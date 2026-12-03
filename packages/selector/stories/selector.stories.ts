import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/selector';
import type { OpcionSelector } from '@lit-roa/selector';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const sucursales: OpcionSelector[] = [
  { valor: 'centro', etiqueta: 'Centro · 5 Poniente 312' },
  { valor: 'angelopolis', etiqueta: 'Angelópolis · Blvd. del Niño Poblano' },
  { valor: 'cholula', etiqueta: 'Cholula (cerrada hoy)', deshabilitada: true },
];
const estados: OpcionSelector[] = [
  { valor: 'cdmx', etiqueta: 'Ciudad de México', grupo: 'Centro' },
  { valor: 'pue', etiqueta: 'Puebla', grupo: 'Centro' },
  { valor: 'jal', etiqueta: 'Jalisco', grupo: 'Occidente' },
];

const meta: Meta = {
  title: 'Formularios/Selector',
  id: 'selector',
  component: 'lr-selector',
  parameters: docsDe(paquete, 'lr-selector'),
  args: { etiqueta: 'Sucursal', name: 'sucursal', placeholder: 'Elige una sucursal', opciones: sucursales, requerido: true },
  decorators: [(historia) => html`<div style="max-width: 420px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const ConGrupos: Historia = {
  name: 'Con grupos y ayuda',
  render: () =>
    html`<lr-selector etiqueta="Estado" name="estado" value="pue" ayuda="Donde recibes el pedido." .opciones=${estados}></lr-selector>`,
};

export const ErrorYDeshabilitado: Historia = {
  name: 'Error y deshabilitado',
  render: () => html`<div class="pila">
    <lr-selector etiqueta="Con error" error="Esta sucursal no tiene todo tu carrito." opciones='[{"valor":"centro","etiqueta":"Centro"}]' value="centro"></lr-selector>
    <lr-selector etiqueta="Deshabilitado" deshabilitado opciones='[{"valor":"a","etiqueta":"Sin opciones"}]'></lr-selector>
  </div>`,
};
