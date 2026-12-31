import { Renderer, type LoadingStep } from './render/renderer';

// Écran d'attente, présent dès index.html : la préparation des shaders prend plusieurs secondes au premier chargement.
// Chaque étape après la première fige toute la page (voir Renderer.create), la dernière bien plus longtemps : le texte en
// prévient, faute de pouvoir animer quoi que ce soit

const RELIEF = 'Étape 2 sur 3 : préparation du relief…';
/** progress : part (%) du temps de chargement écoulée au début de l'étape, mesurée à froid (environ 6 s en tout). */
const STEPS: Record<LoadingStep, { progress: number; text: string }> = {
  // Rien n'est encore fait, mais une barre tout à fait vide ne se remarquerait pas
  compile: { progress: 3, text: 'Étape 1 sur 3 : compilation des shaders…' },
  probes: { progress: 15, text: RELIEF },
  cone: { progress: 22, text: RELIEF },
  march: { progress: 26, text: RELIEF },
  image: {
    progress: 34,
    text: 'Étape 3 sur 3 : préparation du rendu…\nAu premier chargement, la page se fige quelques secondes : c’est normal.',
  },
};

const screen = document.querySelector<HTMLElement>('#loading')!;
const bar = screen.querySelector('progress')!;
const message = screen.querySelector('p')!;

/** Crée le moteur de rendu en affichant ses étapes, ou l'erreur qui l'en empêche. */
export async function loadRenderer(canvas: HTMLCanvasElement): Promise<Renderer> {
  try {
    return await Renderer.create(canvas, (step) => {
      bar.value = STEPS[step].progress;
      message.textContent = STEPS[step].text;
    });
  } catch (error) {
    bar.remove();
    message.textContent = `Impossible de démarrer le rendu 3D sur cet appareil.\n${(error as Error).message.slice(0, 300)}`;
    throw error;
  }
}

/** Efface l'écran d'attente. */
export function hideLoading() {
  screen.classList.add('done');
  screen.addEventListener('transitionend', () => screen.remove(), { once: true });
}
