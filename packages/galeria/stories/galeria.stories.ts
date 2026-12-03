import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/galeria';
import type { ImagenGaleria } from '@lit-roa/galeria';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const imagenes: ImagenGaleria[] = ['taza-1', 'taza-2', 'taza-3', 'taza-4', 'taza-5'].map((s) => ({
  src: `https://picsum.photos/seed/${s}/800`,
  grande: `https://picsum.photos/seed/${s}/1600`,
}));

const meta: Meta = {
  title: 'Catálogo/Galería',
  id: 'galeria',
  component: 'lr-galeria',
  parameters: docsDe(paquete, 'lr-galeria'),
  args: { nombre: 'Taza de barro', imagenes, indice: 0, sinZoom: false },
  decorators: [(historia) => html`<div style="max-width: 560px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const UnaImagen: Historia = {
  name: 'Una sola imagen, sin zoom',
  args: { imagenes: imagenes.slice(0, 1), sinZoom: true },
};
