import '@lit-roa/calificacion';
import type { DetalleCambioCalificacion } from '@lit-roa/calificacion';

document.addEventListener('cambio', (e) => {
  document.querySelector('#registro')!.textContent = `cambio → ${JSON.stringify((e as CustomEvent<DetalleCambioCalificacion>).detail)}`;
});
