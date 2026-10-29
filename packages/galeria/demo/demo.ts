const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? '')}`);
import '@lit-roa/galeria';
import type { LrGaleria } from '@lit-roa/galeria';

const galeria = document.querySelector<LrGaleria>('#galeria')!;
galeria.imagenes = ['taza-1', 'taza-2', 'taza-3', 'taza-4', 'taza-5'].map((s) => ({
  src: `https://picsum.photos/seed/${s}/800`,
  grande: `https://picsum.photos/seed/${s}/1600`,
}));
galeria.addEventListener('cambio-imagen', anotar('cambio-imagen'));
