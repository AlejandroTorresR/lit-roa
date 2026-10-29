import '@lit-roa/boton';
import '@lit-roa/pasos';
import type { DetalleCambioPaso, LrPasos } from '@lit-roa/pasos';

const pasos = [
  { titulo: 'Carrito' },
  { titulo: 'Datos', descripcion: 'Nombre y correo' },
  { titulo: 'Envío', descripcion: 'Dirección o recoger' },
  { titulo: 'Pago' },
];
const todos = [...document.querySelectorAll<LrPasos>('lr-pasos')];
todos.forEach((p) => (p.pasos = pasos));
const fijar = (n: number) => todos.forEach((p) => (p.actual = Math.min(pasos.length - 1, Math.max(0, n))));

document.querySelector('#siguiente')!.addEventListener('click', () => fijar(todos[0].actual + 1));
document.querySelector('#atras')!.addEventListener('click', () => fijar(todos[0].actual - 1));
document.addEventListener('cambio-paso', (e) => {
  const { indice } = (e as CustomEvent<DetalleCambioPaso>).detail;
  document.querySelector('#registro')!.textContent = `cambio-paso → ${JSON.stringify((e as CustomEvent).detail)}`;
  fijar(indice);
});
