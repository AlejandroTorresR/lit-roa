import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/banner';
import '@lit-roa/carrusel';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const tarjeta = 'display:grid;place-items:center;height:160px;border-radius:12px;background:#fff;border:1px solid #e5e7eb;font-weight:600';
const tarjetas = (prefijo: string, n: number) => Array.from({ length: n }, (_, i) => html`<div style=${tarjeta}>${prefijo} ${i + 1}</div>`);

const banners = html`
  <lr-banner prioritario imagen="https://picsum.photos/id/431/1600/700" antetitulo="Nueva cosecha" titulo="Café de altura de Chiapas" boton="Comprar" href="/cafe"></lr-banner>
  <lr-banner imagen="https://picsum.photos/id/1060/1600/700" alineacion="centro" titulo="Envío gratis desde $999" boton="Ver promociones" href="/promos"></lr-banner>
  <lr-banner imagen="https://picsum.photos/id/766/1600/700" titulo="Métodos de preparación" texto="Prensa, V60 y moka." boton="Ver accesorios" href="/accesorios"></lr-banner>
`;

const meta: Meta = {
  title: 'Portada y promociones/Carrusel',
  id: 'carrusel',
  component: 'lr-carrusel',
  parameters: docsDe(paquete, 'lr-carrusel'),
  args: {
    intervalo: 5000,
    porVista: 1,
    porVistaCelular: 1,
    puntosEncima: true,
    ciclico: true,
    efecto: 'deslizar',
    alinear: 'inicio',
    miniaturas: false,
    pestanas: false,
  },
  render: (args) => html`<lr-carrusel
    intervalo=${args.intervalo}
    por-vista=${args.porVista}
    por-vista-celular=${args.porVistaCelular}
    ?puntos-encima=${args.puntosEncima}
    ciclico=${String(args.ciclico)}
    efecto=${args.efecto}
    alinear=${args.alinear}
    ?miniaturas=${args.miniaturas}
    ?pestanas=${args.pestanas}
    >${banners}</lr-carrusel
  >`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Banners con puntos encima' };

export const VariasPorVista: Historia = {
  name: 'Varias por vista (4, y 2 en celular)',
  render: () =>
    html`<lr-carrusel por-vista="4" por-vista-celular="2" intervalo="0" etiqueta="Más vendidos" style="--lr-carrusel-espacio: 1rem">${tarjetas('Producto', 6)}</lr-carrusel>`,
};

export const Desvanecer: Historia = {
  name: 'Desvanecer con miniaturas',
  render: () => html`<lr-carrusel efecto="desvanecer" miniaturas intervalo="0" etiqueta="Galería">
    <lr-banner imagen="https://picsum.photos/id/431/1600/700" titulo="Café de altura"></lr-banner>
    <lr-banner imagen="https://picsum.photos/id/1060/1600/700" titulo="Barra de café"></lr-banner>
    <lr-banner imagen="https://picsum.photos/id/766/1600/700" titulo="Preparación"></lr-banner>
    <lr-banner imagen="https://picsum.photos/id/225/1600/700" titulo="Té"></lr-banner>
  </lr-carrusel>`,
};

export const Centrado: Historia = {
  name: 'Centrado, se asoma la siguiente',
  render: () =>
    html`<lr-carrusel por-vista="1.3" por-vista-celular="1.1" alinear="centro" intervalo="0" etiqueta="Destacados" style="--lr-carrusel-espacio: 1rem">${tarjetas('Destacado', 4)}</lr-carrusel>`,
};

export const PorPagina: Historia = {
  name: 'Por página, sin ciclo',
  render: () =>
    html`<lr-carrusel por-vista="3" por-vista-celular="2" por-pagina ciclico="false" intervalo="0" etiqueta="Novedades" style="--lr-carrusel-espacio: 1rem">${tarjetas('Novedad', 7)}</lr-carrusel>`,
};
