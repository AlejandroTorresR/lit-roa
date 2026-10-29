const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? '')}`);
import '@lit-roa/grilla-productos';
import '@lit-roa/tarjeta-producto';
import type { LrGrillaProductos } from '@lit-roa/grilla-productos';

const grilla = document.querySelector<LrGrillaProductos>('#grilla')!;
const productos = [
  ['cafe', 'Café de Chiapas 250 g', 189, 220],
  ['taza', 'Taza de barro', 149],
  ['prensa', 'Prensa francesa', 650],
  ['molino', 'Molino manual', 899, 1050],
  ['filtros', 'Filtros de papel (100)', 89],
  ['termo', 'Termo de acero', 420],
  ['chemex', 'Cafetera Chemex', 1290],
  ['granos', 'Café en grano 1 kg', 590],
] as const;

const cargar = (lista: readonly (readonly [string, string, number, number?])[]) => {
  grilla.cargando = true;
  grilla.replaceChildren();
  setTimeout(() => {
    for (const [id, nombre, precio, antes] of lista) {
      const t = document.createElement('lr-tarjeta-producto');
      Object.assign(t, { idProducto: id, nombre, precio, precioAntes: antes, imagen: `https://picsum.photos/seed/${id}/400` });
      grilla.append(t);
    }
    grilla.cargando = false;
  }, 1500);
};
cargar(productos);
document.querySelector('#recargar')!.addEventListener('click', () => cargar(productos));
document.querySelector('#vaciar')!.addEventListener('click', () => cargar([]));
document.addEventListener('agregar-al-carrito', anotar('agregar-al-carrito'));
