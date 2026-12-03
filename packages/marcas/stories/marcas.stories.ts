import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/marcas';
import type { Marca } from '@lit-roa/marcas';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const colores = ['#0f766e', '#b45309', '#1d4ed8', '#be123c', '#6d28d9', '#15803d', '#0369a1'];
const nombres = ['Altura', 'Moka', 'Verde Sur', 'Tostado', 'La Finca', 'Brisa', 'Cumbre'];
const logo = (nombre: string, color: string, ancho: number) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="60" viewBox="0 0 ${ancho} 60"><circle cx="30" cy="30" r="22" fill="${color}"/><text x="62" y="40" font-family="sans-serif" font-weight="700" font-size="26" fill="${color}">${nombre}</text></svg>`,
  );
const marcas: Marca[] = nombres.map((n, i) => ({ src: logo(n, colores[i], 70 + n.length * 17), alt: n, href: i % 2 ? `/marcas/${i}` : undefined }));

const meta: Meta = {
  title: 'Portada y promociones/Marcas',
  id: 'marcas',
  component: 'lr-marcas',
  parameters: docsDe(paquete, 'lr-marcas'),
  args: { marcas, velocidad: 40, direccion: 'izquierda', gris: false, pausado: false },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Por omisión (40 px/s, a la izquierda)' };

export const Gris: Historia = {
  name: 'En gris, más lenta, a la derecha',
  render: () => html`<lr-marcas gris velocidad="20" direccion="derecha" style="--lr-marcas-alto: 2.25rem" .marcas=${marcas}></lr-marcas>`,
};

export const Pocas: Historia = {
  name: 'Solo dos marcas (se repiten para llenar)',
  args: { marcas: marcas.slice(0, 2) },
};
