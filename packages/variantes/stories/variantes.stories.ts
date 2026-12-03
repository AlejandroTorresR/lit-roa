import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/variantes';
import type { OpcionVariante } from '@lit-roa/variantes';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const opciones: OpcionVariante[] = [
  {
    nombre: 'Color',
    tipo: 'colores',
    valores: [
      { valor: 'terracota', etiqueta: 'Terracota', color: '#b45309' },
      { valor: 'negro', etiqueta: 'Negro', color: '#1f2937' },
      { valor: 'crema', etiqueta: 'Crema', color: '#f5f0e6' },
      { valor: 'verde', etiqueta: 'Verde olivo', color: '#4d7c0f', disponible: false },
    ],
  },
  {
    nombre: 'Tamaño',
    valores: [
      { valor: 'ch', etiqueta: 'Chica (250 ml)' },
      { valor: 'm', etiqueta: 'Mediana (350 ml)' },
      { valor: 'g', etiqueta: 'Grande (500 ml)', disponible: false },
    ],
  },
];

const meta: Meta = {
  title: 'Catálogo/Variantes',
  id: 'variantes',
  component: 'lr-variantes',
  parameters: docsDe(paquete, 'lr-variantes'),
  args: { opciones, seleccion: { Color: 'terracota' } },
  decorators: [(historia) => html`<div class="tarjeta" style="max-width: 560px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};
