import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/banner';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Portada y promociones/Banner',
  id: 'banner',
  component: 'lr-banner',
  parameters: docsDe(paquete, 'lr-banner'),
  args: {
    imagen: 'https://picsum.photos/id/431/1600/700',
    imagenCelular: 'https://picsum.photos/id/431/700/900',
    antetitulo: 'Nueva cosecha',
    titulo: 'Café de altura de Chiapas',
    texto: 'Tostado cada semana y enviado a todo México.',
    boton: 'Comprar ahora',
    href: '/productos/cafe',
    idBanner: 'cosecha',
    alineacion: 'izquierda',
    prioritario: true,
  },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Alineado a la izquierda' };

export const Centrado: Historia = {
  render: () =>
    html`<lr-banner alineacion="centro" imagen="https://picsum.photos/id/1060/1600/700" titulo="Envío gratis desde $999" texto="Solo este fin de semana." boton="Ver promociones" href="/promos" style="--lr-banner-alto: 18rem"></lr-banner>`,
};

export const SinImagen: Historia = {
  name: 'Sin imagen, a la derecha',
  render: () =>
    html`<lr-banner alineacion="derecha" titulo="Regala café" texto="Tarjetas de regalo desde $300." boton="Elegir tarjeta" href="/regalo" style="--lr-banner-alto: 14rem; --lr-banner-fondo: #7c2d12"></lr-banner>`,
};
