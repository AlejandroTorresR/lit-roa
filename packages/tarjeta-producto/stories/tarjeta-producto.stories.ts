import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/tarjeta-producto';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const etiqueta = 'background:#dc2626;color:#fff;font-size:.75rem;font-weight:700;padding:.125rem .5rem;border-radius:999px';

const meta: Meta = {
  title: 'Catálogo/Tarjeta de producto',
  id: 'tarjeta-producto',
  component: 'lr-tarjeta-producto',
  parameters: docsDe(paquete, 'lr-tarjeta-producto'),
  args: {
    idProducto: 'taza',
    nombre: 'Taza de barro',
    precio: 149,
    precioAntes: 199,
    imagen: 'https://picsum.photos/seed/taza/400',
    textoBoton: 'Agregar al carrito',
    agotado: false,
  },
  decorators: [(historia) => html`<div style="max-width: 260px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Variantes: Historia = {
  name: 'Normal, oferta, agotado, tema alterno y evento',
  decorators: [(historia) => html`<div class="rejilla" style="max-width: 1100px">${historia()}</div>`],
  render: () => html`
    <lr-tarjeta-producto id-producto="cafe-250" nombre="Café de Chiapas 250 g" precio="189" imagen="https://picsum.photos/seed/cafe/400" href="#cafe"></lr-tarjeta-producto>
    <lr-tarjeta-producto id-producto="taza" nombre="Taza de barro" precio="149" precio-antes="199" texto-boton="Agregar al carrito" imagen="https://picsum.photos/seed/taza/400">
      <span slot="etiqueta" style=${etiqueta}>Oferta</span>
    </lr-tarjeta-producto>
    <lr-tarjeta-producto id-producto="prensa" nombre="Prensa francesa" precio="650" imagen="https://picsum.photos/seed/prensa/400" agotado></lr-tarjeta-producto>
    <lr-tarjeta-producto
      style="--lr-color-primario: #0f766e; --lr-radio: 0.25rem"
      id-producto="molino"
      nombre="Molino manual (tema alterno)"
      precio="899"
      imagen="https://picsum.photos/seed/molino/400"
      texto-boton="Lo quiero"
    ></lr-tarjeta-producto>
    <lr-tarjeta-producto
      style="--lr-tarjeta-proporcion: 4 / 3"
      nombre="Taller de barismo (evento)"
      detalle="sábado 15 de noviembre, 10:00"
      precio-texto="Gratis"
      imagen="https://picsum.photos/seed/taller/400/300"
      href="#taller"
    >
      <span slot="etiqueta" style=${etiqueta}>Evento</span>
      <span slot="etiqueta" style="${etiqueta};background:#16a34a">Destacado</span>
    </lr-tarjeta-producto>
  `,
};
