import '@lit-roa/boton';
import '@lit-roa/linea-carrito';
import '@lit-roa/mini-carrito';
import type { LrMiniCarrito } from '@lit-roa/mini-carrito';
import type { LrLineaCarrito } from '@lit-roa/linea-carrito';

const carrito = document.querySelector<LrMiniCarrito>('#carrito')!;
const registro = document.querySelector('#registro')!;
const lineas = () => [...carrito.querySelectorAll<LrLineaCarrito>('lr-linea-carrito')];
const recalcular = () => {
  carrito.cantidad = lineas().reduce((s, l) => s + l.cantidad, 0);
  const subtotal = lineas().reduce((s, l) => s + l.cantidad * l.precio, 0);
  document.querySelector('#subtotal')!.textContent = subtotal.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
};

carrito.addEventListener('abrir', () => (registro.textContent = 'abrir'));
carrito.addEventListener('cerrar', () => (registro.textContent = 'cerrar'));
carrito.addEventListener('cambio-cantidad', () => recalcular());
carrito.addEventListener('quitar', (e) => {
  (e.target as HTMLElement).remove();
  recalcular();
});
document.querySelector('#agregar')!.addEventListener('click', () => {
  const taza = lineas().find((l) => l.idProducto === 'taza');
  if (taza) taza.cantidad += 1;
  recalcular();
});
document.querySelector('#vaciar')!.addEventListener('click', () => {
  lineas().forEach((l) => l.remove());
  recalcular();
});
