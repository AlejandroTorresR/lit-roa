import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/linea-carrito';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Carrito y pedidos/Línea del carrito',
  id: 'linea-carrito',
  component: 'lr-linea-carrito',
  parameters: docsDe(paquete, 'lr-linea-carrito'),
  args: {
    idProducto: 'cafe',
    nombre: 'Café de Chiapas 250 g',
    variante: 'Molido · Tueste medio',
    precio: 189,
    cantidad: 2,
    max: 6,
    imagen: 'https://picsum.photos/seed/cafe/200',
    soloLectura: false,
    compacta: false,
  },
  decorators: [(historia) => html`<div class="tarjeta" style="max-width: 640px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Editables: Historia = {
  name: 'Editables, con descuento y aviso',
  render: () => html`
    <lr-linea-carrito id-producto="cafe" nombre="Café de Chiapas 250 g" variante="Molido · Tueste medio" precio="189" cantidad="2" max="6" imagen="https://picsum.photos/seed/cafe/200" href="/productos/cafe"></lr-linea-carrito>
    <lr-linea-carrito id-producto="taza" nombre="Taza de barro hecha a mano" variante="Color: Terracota" precio="149" precio-antes="199" imagen="https://picsum.photos/seed/taza/200">
      <span slot="extra" style="color:#b45309;font-size:.8125rem">¡Solo quedan 2!</span>
    </lr-linea-carrito>
  `,
};

export const SoloLectura: Historia = {
  name: 'Solo lectura y compacta (checkout)',
  render: () =>
    html`<lr-linea-carrito solo-lectura compacta nombre="Café de Chiapas 250 g" variante="Molido" precio="189" cantidad="2" imagen="https://picsum.photos/seed/cafe/200"></lr-linea-carrito>`,
};
