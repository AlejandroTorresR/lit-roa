import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/paginacion';
import type { LrPaginacion } from '@lit-roa/paginacion';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Catálogo/Paginación',
  id: 'paginacion',
  component: 'lr-paginacion',
  parameters: docsDe(paquete, 'lr-paginacion'),
  args: { modo: 'paginas', pagina: 5, totalPaginas: 20 },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Paginas: Historia = {
  name: 'Páginas (con ligas reales y pocas páginas)',
  render: () => html`<div class="pila">
    <lr-paginacion pagina="5" total-paginas="20" href="/productos?pagina={n}"></lr-paginacion>
    <lr-paginacion pagina="2" total-paginas="4"></lr-paginacion>
  </div>`,
};

/** Simula que llegan 24 productos más. */
async function cargarMas(e: Event) {
  const p = e.currentTarget as LrPaginacion;
  p.cargando = true;
  await new Promise((r) => setTimeout(r, 600));
  p.mostrando = Math.min(p.total, p.mostrando + 24);
  p.cargando = false;
}

export const CargarMas: Historia = {
  name: 'Cargar más',
  render: () => html`<lr-paginacion modo="cargar-mas" mostrando="24" total="60" @cargar-mas=${cargarMas}></lr-paginacion>`,
};
