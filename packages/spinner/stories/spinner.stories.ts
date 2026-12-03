import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/spinner';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Básicos/Spinner',
  id: 'spinner',
  component: 'lr-spinner',
  parameters: docsDe(paquete, 'lr-spinner'),
  args: { tamano: 'mediano', texto: 'Cargando productos…' },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Tamanos: Historia = {
  name: 'Tamaños',
  render: () => html`<div class="tarjeta fila" style="display:flex">
    <lr-spinner tamano="chico"></lr-spinner>
    <lr-spinner></lr-spinner>
    <lr-spinner tamano="grande"></lr-spinner>
    <lr-spinner texto="Cargando productos…"></lr-spinner>
  </div>`,
};

export const Centrado: Historia = {
  render: () => html`<div class="tarjeta"><lr-spinner centrado tamano="grande" texto="Revisando tu pago…"></lr-spinner></div>`,
};
