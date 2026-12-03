import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/tarjeta-pedido';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Carrito y pedidos/Tarjeta de pedido',
  id: 'tarjeta-pedido',
  component: 'lr-tarjeta-pedido',
  parameters: docsDe(paquete, 'lr-tarjeta-pedido'),
  args: {
    numero: 'A-1042',
    fecha: '2026-10-28T17:20:00Z',
    estado: 'Enviado',
    tonoEstado: 'info',
    total: 527,
    resumen: 'Café de Chiapas 250 g, Taza de barro y 1 más',
    imagenes: ['https://picsum.photos/seed/cafe/120', 'https://picsum.photos/seed/taza/120'],
    href: '/pedido?id=1042',
  },
  decorators: [(historia) => html`<div class="tarjeta" style="max-width: 720px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const MisPedidos: Historia = {
  name: 'Mis pedidos (todos los estados)',
  render: () => html`
    <lr-tarjeta-pedido numero="A-1042" fecha="2026-10-28T17:20:00Z" estado="Enviado" tono-estado="info" total="527" resumen="Café de Chiapas 250 g, Taza de barro y 1 más" href="/pedido?id=1042" imagenes='["https://picsum.photos/seed/cafe/120","https://picsum.photos/seed/taza/120"]'></lr-tarjeta-pedido>
    <lr-tarjeta-pedido numero="A-1039" fecha="2026-10-20T12:00:00Z" estado="Esperando tu pago" tono-estado="aviso" total="189" resumen="Café de Chiapas 250 g" href="/pedido?id=1039">
      <button type="button">Pagar ahora</button>
    </lr-tarjeta-pedido>
    <lr-tarjeta-pedido numero="A-1001" fecha="2026-09-02T12:00:00Z" estado="Completado" tono-estado="exito" total="1240" resumen="Molino manual"></lr-tarjeta-pedido>
    <lr-tarjeta-pedido numero="A-0998" fecha="2026-08-30T12:00:00Z" estado="Cancelado" tono-estado="peligro" total="99" resumen="Filtros de papel"></lr-tarjeta-pedido>
  `,
};
