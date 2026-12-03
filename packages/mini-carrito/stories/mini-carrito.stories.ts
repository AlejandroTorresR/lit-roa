import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/boton';
import '@lit-roa/linea-carrito';
import '@lit-roa/mini-carrito';
import type { LrLineaCarrito } from '@lit-roa/linea-carrito';
import type { LrMiniCarrito } from '@lit-roa/mini-carrito';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

/** Recalcula piezas y subtotal cuando cambian las líneas. */
function recalcular(carrito: LrMiniCarrito) {
  const lineas = [...carrito.querySelectorAll<LrLineaCarrito>('lr-linea-carrito')];
  carrito.cantidad = lineas.reduce((s, l) => s + l.cantidad, 0);
  const subtotal = lineas.reduce((s, l) => s + l.cantidad * l.precio, 0);
  carrito.querySelector('.subtotal')!.textContent = subtotal.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

const meta: Meta = {
  title: 'Carrito y pedidos/Mini carrito',
  id: 'mini-carrito',
  component: 'lr-mini-carrito',
  parameters: docsDe(paquete, 'lr-mini-carrito'),
  args: { cantidad: 3, titulo: 'Tu carrito', icono: 'bolsa', sinPanel: false },
  render: (args) => html`<div class="barra">
    <span>Café La Roa</span>
    <lr-mini-carrito
      cantidad=${args.cantidad}
      titulo=${args.titulo}
      icono=${args.icono}
      ?sin-panel=${args.sinPanel}
      @cambio-cantidad=${(e: Event) => recalcular(e.currentTarget as LrMiniCarrito)}
      @quitar=${(e: Event) => {
        (e.target as HTMLElement).remove();
        recalcular(e.currentTarget as LrMiniCarrito);
      }}
    >
      <lr-linea-carrito compacta id-producto="cafe" nombre="Café de Chiapas 250 g" variante="Molido" precio="189" cantidad="2" imagen="https://picsum.photos/seed/cafe/200"></lr-linea-carrito>
      <lr-linea-carrito compacta id-producto="taza" nombre="Taza de barro" variante="Terracota" precio="149" imagen="https://picsum.photos/seed/taza/200"></lr-linea-carrito>
      <div slot="pie">
        <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:.75rem"><span>Subtotal</span><span class="subtotal">$527.00</span></div>
        <lr-boton bloque tamano="grande">Ir a pagar</lr-boton>
      </div>
    </lr-mini-carrito>
  </div>`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'En el header (ábrelo con el ícono)' };

export const Vacio: Historia = {
  name: 'Vacío, ícono de carrito',
  render: () => html`<div class="barra"><span>Café La Roa</span><lr-mini-carrito icono="carrito"></lr-mini-carrito></div>`,
};
