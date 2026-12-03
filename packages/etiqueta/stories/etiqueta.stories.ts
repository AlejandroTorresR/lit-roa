import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/etiqueta';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Básicos/Etiqueta',
  id: 'etiqueta',
  component: 'lr-etiqueta',
  parameters: docsDe(paquete, 'lr-etiqueta'),
  args: { contenido: 'Nuevo', variante: 'primario' },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Suaves: Historia = {
  render: () => html`<div class="fila">
    <lr-etiqueta>Neutral</lr-etiqueta>
    <lr-etiqueta variante="primario">Nuevo</lr-etiqueta>
    <lr-etiqueta variante="exito" punto>Disponible</lr-etiqueta>
    <lr-etiqueta variante="aviso">Pocas piezas</lr-etiqueta>
    <lr-etiqueta variante="peligro">Agotado</lr-etiqueta>
    <lr-etiqueta variante="info">Envío gratis</lr-etiqueta>
  </div>`,
};

export const SolidasYGrandes: Historia = {
  name: 'Sólidas, cuadradas y grandes',
  render: () => html`<div class="fila">
    <lr-etiqueta solida variante="peligro">-20%</lr-etiqueta>
    <lr-etiqueta solida variante="primario">Oferta</lr-etiqueta>
    <lr-etiqueta solida variante="neutral" cuadrada>Preventa</lr-etiqueta>
    <lr-etiqueta tamano="grande" variante="exito" punto>Pedido entregado</lr-etiqueta>
  </div>`,
};
