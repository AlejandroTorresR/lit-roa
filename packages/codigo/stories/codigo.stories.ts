import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/codigo';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Formularios/Código',
  id: 'codigo',
  component: 'lr-codigo',
  parameters: docsDe(paquete, 'lr-codigo'),
  args: {
    etiqueta: 'Código de 6 dígitos',
    name: 'codigo',
    digitos: 6,
    requerido: true,
    ayuda: 'Te lo mandamos a ana@correo.mx. Vence en 10 minutos.',
  },
  decorators: [(historia) => html`<div style="max-width: 560px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const ConError: Historia = {
  name: 'Con error',
  render: () => html`<lr-codigo value="482" error="El código no es válido o ya venció. Pide otro."></lr-codigo>`,
};

export const Alfanumerico: Historia = {
  name: 'Alfanumérico de 4',
  render: () => html`<lr-codigo etiqueta="Código del cupón" digitos="4" alfanumerico></lr-codigo>`,
};
