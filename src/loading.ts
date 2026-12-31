import { Renderer, type LoadingStep } from './render/renderer';

// Écran d'attente, présent dès index.html : la préparation des shaders prend plusieurs secondes au premier chargement.
// La dernière étape, la plus longue, fige toute la page (voir Renderer.create) : le texte en prévient, faute de pouvoir
// animer quoi que ce soit

const STEPS: Record<LoadingStep, { progress: number; text: string }> = {
  compile: { progress: 1, text: 'Étape 1 sur 3 : compilation des shaders…' },
  probes: { progress: 2, text: 'Étape 2 sur 3 : préparation du relief…' },
  terrain: {
    progress: 3,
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
