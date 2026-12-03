import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/precio';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Básicos/Precio',
  id: 'precio',
  component: 'lr-precio',
  parameters: docsDe(paquete, 'lr-precio'),
  args: { precio: 899, precioAntes: 1050, tamano: 'mediano', meses: 6 },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Variantes: Historia = {
  render: () => html`<div class="fila" style="gap:1.5rem">
    <lr-precio precio="189"></lr-precio>
    <lr-precio precio="149" precio-antes="199"></lr-precio>
    <lr-precio precio="89" desde tamano="chico"></lr-precio>
    <lr-precio precio="1290" mostrar-moneda></lr-precio>
  </div>`,
};

export const PaginaDeProducto: Historia = {
  name: 'Página de producto',
  render: () => html`<lr-precio tamano="grande" precio="899" precio-antes="1050" meses="6"></lr-precio>`,
};
