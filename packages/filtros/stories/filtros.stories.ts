import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/filtros';
import type { GrupoFiltro } from '@lit-roa/filtros';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const grupos: GrupoFiltro[] = [
  {
    id: 'categoria',
    titulo: 'Categoría',
    opciones: [
      { valor: 'cafe', etiqueta: 'Café', conteo: 24 },
      { valor: 'metodos', etiqueta: 'Métodos de preparación', conteo: 12 },
      { valor: 'tazas', etiqueta: 'Tazas', conteo: 9 },
      { valor: 'accesorios', etiqueta: 'Accesorios', conteo: 15 },
    ],
  },
  { id: 'tueste', titulo: 'Tueste', tipo: 'chips', opciones: [{ valor: 'Claro' }, { valor: 'Medio' }, { valor: 'Oscuro' }] },
  { id: 'precio', titulo: 'Precio', tipo: 'rango', precio: true, min: 50, max: 2000 },
  { id: 'origen', titulo: 'Origen', cerrado: true, opciones: [{ valor: 'Chiapas' }, { valor: 'Veracruz' }, { valor: 'Oaxaca' }] },
];

const meta: Meta = {
  title: 'Catálogo/Filtros y orden',
  id: 'filtros',
  component: 'lr-filtros',
  parameters: docsDe(paquete, 'lr-filtros', 'lr-orden'),
  args: { grupos, valores: { tueste: ['Medio'] }, sinActivos: false },
  decorators: [(historia) => html`<div style="max-width: 320px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const PanelLateral: Historia = {
  name: 'Panel lateral con orden',
  render: () => html`<div class="pila">
    <lr-orden></lr-orden>
    <lr-filtros .grupos=${grupos} .valores=${{ tueste: ['Medio'] }}></lr-filtros>
  </div>`,
};

export const Orden: Historia = {
  name: 'Solo el orden (lr-orden)',
  render: () => html`<lr-orden orden="precio-asc"></lr-orden>`,
};
