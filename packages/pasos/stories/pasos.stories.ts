import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/pasos';
import type { DetalleCambioPaso, LrPasos, Paso } from '@lit-roa/pasos';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const pasos: Paso[] = [
  { titulo: 'Carrito' },
  { titulo: 'Datos', descripcion: 'Nombre y correo' },
  { titulo: 'Envío', descripcion: 'Dirección o recoger' },
  { titulo: 'Pago' },
];

const meta: Meta = {
  title: 'Carrito y pedidos/Pasos',
  id: 'pasos',
  component: 'lr-pasos',
  parameters: docsDe(paquete, 'lr-pasos'),
  args: { pasos, actual: 2, sinRegresar: false },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Angosto: Historia = {
  name: 'En un contenedor angosto (clic en un paso anterior)',
  render: () => html`<div style="max-width: 360px">
    <lr-pasos
      actual="2"
      .pasos=${pasos}
      @cambio-paso=${(e: Event) => ((e.currentTarget as LrPasos).actual = (e as CustomEvent<DetalleCambioPaso>).detail.indice)}
    ></lr-pasos>
  </div>`,
};

export const SoloTexto: Historia = {
  name: 'Pasos como texto, sin regresar',
  render: () => html`<lr-pasos actual="1" sin-regresar .pasos=${['Datos', 'Pago', 'Listo']}></lr-pasos>`,
};
