import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/barra-anuncio';
import type { MensajeAnuncio } from '@lit-roa/barra-anuncio';
import { iconoTruck } from '@lit-roa/base';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const mensajes: MensajeAnuncio[] = [
  { texto: 'Envío gratis desde $999', liga: 'Ver detalles', href: '/envios', id: 'envio' },
  { texto: '6 meses sin intereses con tarjetas participantes' },
  { texto: 'Nueva cosecha de Chiapas', liga: 'Comprar', href: '/cafe' },
];

const meta: Meta = {
  title: 'Portada y promociones/Barra de anuncio',
  id: 'barra-anuncio',
  component: 'lr-barra-anuncio',
  parameters: { ...docsDe(paquete, 'lr-barra-anuncio'), layout: 'fullscreen' },
  args: { mensajes, intervalo: 4000, cerrable: true },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Varios mensajes, cerrable' };

export const ConIcono: Historia = {
  name: 'Un mensaje con ícono y color',
  render: () => html`<lr-barra-anuncio texto="Pedidos antes de las 2 pm salen el mismo día" style="--lr-anuncio-fondo: #065f46"
    ><span slot="icono">${iconoTruck}</span></lr-barra-anuncio
  >`,
};
