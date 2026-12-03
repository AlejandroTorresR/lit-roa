import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/cantidad';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Formularios/Cantidad',
  id: 'cantidad',
  component: 'lr-cantidad',
  parameters: docsDe(paquete, 'lr-cantidad'),
  args: { valor: 1, min: 1, max: 5, tamano: 'mediano' },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Variantes: Historia = {
  name: 'Normal, con máximo, chico y deshabilitado',
  render: () => html`<div class="fila">
    <lr-cantidad></lr-cantidad>
    <lr-cantidad valor="4" max="5"></lr-cantidad>
    <lr-cantidad tamano="chico" valor="2"></lr-cantidad>
    <lr-cantidad deshabilitado valor="1"></lr-cantidad>
  </div>`,
};
