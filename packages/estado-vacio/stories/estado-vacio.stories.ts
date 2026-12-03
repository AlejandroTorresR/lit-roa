import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/estado-vacio';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Básicos/Estado vacío',
  id: 'estado-vacio',
  component: 'lr-estado-vacio',
  parameters: docsDe(paquete, 'lr-estado-vacio'),
  args: {
    icono: 'bolsa',
    titulo: 'Tu carrito está vacío',
    texto: 'Agrega productos desde el catálogo y aquí los verás.',
    accion: 'Ver productos',
    href: '/',
  },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const OtrosIconos: Historia = {
  name: 'Otros íconos (compacto)',
  render: () => html`<div class="rejilla">
    <div class="tarjeta"><lr-estado-vacio compacto icono="pedidos" titulo="Todavía no tienes pedidos"></lr-estado-vacio></div>
    <div class="tarjeta"><lr-estado-vacio compacto icono="busqueda" titulo="Sin resultados" texto="Prueba con otras palabras."></lr-estado-vacio></div>
    <div class="tarjeta"><lr-estado-vacio compacto icono="calendario" titulo="Sin horarios" texto="Este mes ya no hay lugares."></lr-estado-vacio></div>
    <div class="tarjeta"><lr-estado-vacio compacto icono="error" titulo="No se pudo cargar" accion="Reintentar"></lr-estado-vacio></div>
    <div class="tarjeta"><lr-estado-vacio compacto icono="carrito" titulo="Carrito"></lr-estado-vacio></div>
    <div class="tarjeta"><lr-estado-vacio compacto icono="paquete" titulo="Paquete"></lr-estado-vacio></div>
  </div>`,
};
