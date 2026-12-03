import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/migas';
import type { Miga } from '@lit-roa/migas';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const migas: Miga[] = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Café', href: '/cafe' },
  { texto: 'Grano entero', href: '/cafe/grano' },
  { texto: 'Chiapas', href: '/cafe/grano/chiapas' },
  { texto: 'Café de altura, tueste medio 500 g' },
];

const meta: Meta = {
  title: 'Navegación/Migas',
  id: 'migas',
  component: 'lr-migas',
  parameters: docsDe(paquete, 'lr-migas'),
  args: { migas },
  decorators: [(historia) => html`<div class="tarjeta">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Ruta de producto' };

export const Angosto: Historia = {
  name: 'Angosto (se recortan las del medio)',
  render: () => html`<div style="max-width: 340px"><lr-migas .migas=${migas}></lr-migas></div>`,
};
