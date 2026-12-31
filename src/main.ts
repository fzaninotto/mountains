import { params } from './params';
import { FlyCamera } from './camera';
import { FrameScheduler } from './scheduler';
import { createGui } from './gui';
import { updateHud } from './hud';
import { applyStartView, viewHash } from './viewUrl';
import { runBenchmark } from './bench';
import { runCapture } from './capture';
import { runProbeTest } from './probeTest';
import { loadRenderer, hideLoading } from './loading';

/** Rayon (m) dans lequel « Aller ailleurs » choisit une position. */
const TELEPORT_RANGE = 500_000;
/** Hauteur (m) au-dessus du sol après une téléportation ou un changement de graine. */
const ARRIVAL_ALTITUDE = 400;

const canvas = document.querySelector<HTMLCanvasElement>('#view')!;
const hud = document.querySelector<HTMLElement>('#hud')!;
const renderer = await loadRenderer(canvas);
const camera = new FlyCamera(canvas, renderer);
// L'URL suit la vue chaque fois qu'une image nette est terminée
const scheduler = new FrameScheduler(renderer, canvas, camera, () => history.replaceState(null, '', viewHash(camera)));

applyStartView(camera);

const gui = createGui({
  viewChanged: () => scheduler.invalidate(),
  newSeed() {
    params.seed = Math.floor(Math.random() * 1e6);
    gui.controllersRecursive().forEach((c) => c.updateDisplay());
    camera.placeAboveGround(ARRIVAL_ALTITUDE);
    scheduler.invalidate();
  },
  teleport() {
    camera.x = (Math.random() * 2 - 1) * TELEPORT_RANGE;
    camera.z = (Math.random() * 2 - 1) * TELEPORT_RANGE;
    camera.placeAboveGround(ARRIVAL_ALTITUDE);
    scheduler.invalidate();
  },
  exportImage: () => scheduler.requestExport(),
});

// #bench lance le banc de mesure à la place de la boucle d'animation (#bench&save enregistre la référence) ;
// #capture rend et enregistre les vues de captures/views.json (développement seulement) ;
// #probe-test compare les sondes GPU à des altitudes de référence
const benchmark = new URLSearchParams(window.location.hash.slice(1));
let loading = true;
if (['bench', 'capture', 'probe-test'].some((mode) => benchmark.has(mode))) hideLoading();
if (benchmark.has('bench')) {
  runBenchmark(renderer, camera, hud, benchmark.has('save'));
} else if (benchmark.has('capture')) {
  runCapture(renderer, camera, hud);
} else if (benchmark.has('probe-test')) {
  runProbeTest(renderer, hud);
} else {
  requestAnimationFrame(frame);
}

let last = performance.now();
function frame(now: number) {
  // Pas de temps réel : le déplacement ne dépend pas de la cadence (plafonné pour les retours d'arrière-plan)
  const dt = Math.min(0.5, (now - last) / 1000);
  last = now;
  const moved = camera.update(dt);
  if (camera.sync() || moved) scheduler.invalidate();
  scheduler.frame(now);
  updateHud(hud, camera, scheduler.status());
  if (loading && scheduler.hasImage()) {
    loading = false;
    hideLoading();
  }
  requestAnimationFrame(frame);
}
