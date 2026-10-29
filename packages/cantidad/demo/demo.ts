import '@lit-roa/cantidad';
import type { DetalleCambioCantidad } from '@lit-roa/cantidad';

document.addEventListener('cambio', (e) => {
  document.querySelector('#registro')!.textContent = `cambio → ${JSON.stringify((e as CustomEvent<DetalleCambioCantidad>).detail)}`;
});
