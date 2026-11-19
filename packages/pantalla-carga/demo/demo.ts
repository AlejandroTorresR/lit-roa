import '@lit-roa/pantalla-carga';
import type { LrPantallaCarga } from '@lit-roa/pantalla-carga';

const registro = document.querySelector('#registro')!;
const espera = document.querySelector<HTMLInputElement>('#espera')!;
let actual = document.querySelector<LrPantallaCarga>('#pantalla')!;

document.addEventListener('lr-pantalla-oculta', (e) => {
  registro.textContent = `lr-pantalla-oculta → ${JSON.stringify((e as CustomEvent).detail)}`;
});

/** Pone una pantalla nueva; como la página ya cargó, el tope cuenta desde ahora. */
function repetir(responde: boolean): void {
  const nueva = actual.cloneNode(true) as LrPantallaCarga;
  nueva.removeAttribute('hidden');
  nueva.removeAttribute('saliendo');
  nueva.removeAttribute('listo');
  const ahora = performance.now();
  nueva.avisoMs = ahora + 2500;
  nueva.topeMs = ahora + 4000;
  actual.replaceWith(nueva);
  actual = nueva;
  registro.textContent = 'Cargando…';
  if (responde) setTimeout(() => (nueva.listo = true), Number(espera.value));
}

document.querySelector('#repetir')!.addEventListener('click', () => repetir(true));
document.querySelector('#lenta')!.addEventListener('click', () => repetir(false));
