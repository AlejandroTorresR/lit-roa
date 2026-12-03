import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/opciones';
import type { Opcion } from '@lit-roa/opciones';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const entrega: Opcion[] = [
  { valor: 'envio', etiqueta: 'Envío a domicilio', descripcion: 'Llega en 2 a 4 días hábiles', detalle: '$99.00' },
  { valor: 'recoger', etiqueta: 'Recoger en sucursal', descripcion: 'Listo en 2 horas', detalle: 'Gratis' },
];
const sucursales: Opcion[] = [
  { valor: 'centro', etiqueta: 'Centro', descripcion: '5 Poniente 312' },
  { valor: 'angelopolis', etiqueta: 'Angelópolis', descripcion: 'Blvd. del Niño Poblano 2510' },
  { valor: 'cholula', etiqueta: 'Cholula', descripcion: 'No tiene todo tu carrito', deshabilitada: true },
];

const meta: Meta = {
  title: 'Formularios/Opciones',
  id: 'opciones',
  component: 'lr-opciones',
  parameters: docsDe(paquete, 'lr-opciones'),
  args: { etiqueta: '¿Cómo quieres recibirlo?', name: 'entrega', value: 'envio', opciones: entrega, variante: 'tarjetas', columnas: 1 },
  decorators: [(historia) => html`<div style="max-width: 560px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const DosColumnas: Historia = {
  name: 'Tarjetas en dos columnas',
  render: () => html`<lr-opciones etiqueta="Sucursal" name="sucursal" columnas="2" requerido .opciones=${sucursales}></lr-opciones>`,
};

export const Lista: Historia = {
  name: 'Lista con error',
  render: () =>
    html`<lr-opciones
      variante="lista"
      etiqueta="Forma de pago"
      value="mp"
      opciones='[{"valor":"mp","etiqueta":"Mercado Pago"},{"valor":"oxxo","etiqueta":"Efectivo en OXXO","deshabilitada":true}]'
      error="Elige una forma de pago."
    ></lr-opciones>`,
};
