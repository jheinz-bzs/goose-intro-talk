export interface ManifestSlide {
  id: string;
  name: string;
  /** The clip that plays when arriving at this slide. */
  clip: string;
  still: string;
  thumb: string;
}

export interface Manifest {
  version: string;
  fps: number;
  width: number;
  height: number;
  slides: ManifestSlide[];
}

export const PRERENDER_DIR = '/prerender/';

const MAX_ATTEMPTS = 60;
const RETRY_DELAY_MS = 1000;

// The prerender can be mid-rebuild or a browser can serve an empty cached body, so retry before giving up.
export async function loadManifest(): Promise<Manifest> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(`${PRERENDER_DIR}manifest.json`, {cache: 'reload'});
      const text = await response.text();
      if (response.ok && text.trim() !== '') return JSON.parse(text) as Manifest;
    } catch {
      // fall through to retry
    }
    if (attempt < MAX_ATTEMPTS) await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS));
  }
  throw new Error('The slides are still building or missing; run npm run present and reload.');
}
