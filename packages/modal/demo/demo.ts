import '@lit-roa/boton';
import '@lit-roa/modal';
import type { DetalleCerrar } from '@lit-roa/modal';

const registro = document.querySelector('#registro')!;
const terminos = document.querySelector<HTMLElement & { abrir(): void; cerrar(): void }>('#terminos')!;
const confirmar = document.querySelector<HTMLElement & { abrir(): void; cerrar(): void }>('#confirmar')!;

document.querySelector('#abrir-terminos')!.addEventListener('click', () => terminos.abrir());
document.querySelector('#abrir-confirmar')!.addEventListener('click', () => confirmar.abrir());
document.querySelector('#aceptar')!.addEventListener('click', () => terminos.cerrar());
document.querySelector('#no')!.addEventListener('click', () => confirmar.cerrar());
document.querySelector('#si')!.addEventListener('click', () => {
  registro.textContent = 'Producto quitado';
  confirmar.cerrar();
});
for (const m of [terminos, confirmar]) {
  m.addEventListener('cerrar', (e) => (registro.textContent = `cerrar → ${m.id} ${JSON.stringify((e as CustomEvent<DetalleCerrar>).detail)}`));
}
