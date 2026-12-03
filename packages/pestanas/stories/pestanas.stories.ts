import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/pestanas';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const paneles = html`
  <lr-panel titulo="Descripción"><p style="margin:0">Café de altura cultivado a 1,400 m en la sierra de Chiapas. Notas a chocolate y nuez.</p></lr-panel>
  <lr-panel titulo="Preparación"><ul style="margin:0"><li>Prensa francesa: 4 min</li><li>V60: 2:30 min</li></ul></lr-panel>
  <lr-panel titulo="Envíos y devoluciones"><p style="margin:0">Envío gratis desde $999. Tienes 30 días para devolverlo.</p></lr-panel>
`;

const meta: Meta = {
  title: 'Navegación/Pestañas',
  id: 'pestanas',
  component: 'lr-pestanas',
  parameters: docsDe(paquete, 'lr-pestanas', 'lr-panel'),
  args: { modo: 'auto', activa: 0, multiples: false, anchoAcordeon: 600 },
  render: (args) => html`<div class="tarjeta">
    <lr-pestanas modo=${args.modo} activa=${args.activa} ?multiples=${args.multiples} ancho-acordeon=${args.anchoAcordeon}>${paneles}</lr-pestanas>
  </div>`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Automático (acordeón si mide menos de 600 px)' };

export const Acordeon: Historia = {
  name: 'Acordeón con varias abiertas',
  render: () => html`<div class="tarjeta" style="max-width: 420px">
    <lr-pestanas modo="acordeon" multiples>${paneles}</lr-pestanas>
  </div>`,
};
