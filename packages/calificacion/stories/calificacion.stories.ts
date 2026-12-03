import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/calificacion';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Básicos/Calificación',
  id: 'calificacion',
  component: 'lr-calificacion',
  parameters: docsDe(paquete, 'lr-calificacion'),
  args: { valor: 4.5, conteo: 128, mostrarValor: true, tamano: 'mediano' },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const SoloLectura: Historia = {
  name: 'Solo lectura',
  render: () => html`<div class="pila">
    <lr-calificacion valor="4.5" conteo="128" mostrar-valor></lr-calificacion>
    <lr-calificacion valor="3" tamano="chico" conteo="12"></lr-calificacion>
  </div>`,
};

export const Editable: Historia = {
  name: 'Editable (reseña)',
  render: () => html`<lr-calificacion editable tamano="grande" etiqueta="Tu calificación"></lr-calificacion>`,
};
