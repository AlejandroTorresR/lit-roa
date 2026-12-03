import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/buscador';
import type { DetalleTexto, LrBuscador, Sugerencia } from '@lit-roa/buscador';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const catalogo: Sugerencia[] = [
  { id: 'cafe', texto: 'Café de Chiapas 250 g', subtitulo: 'Café', precio: 189 },
  { id: 'cafe-v', texto: 'Café de Veracruz 500 g', subtitulo: 'Café', precio: 320 },
  { id: 'cafetera', texto: 'Cafetera Chemex', subtitulo: 'Métodos', precio: 1290 },
  { id: 'taza', texto: 'Taza de barro', subtitulo: 'Tazas', precio: 149 },
  { id: 'taza-v', texto: 'Taza de viaje', subtitulo: 'Tazas', precio: 260 },
].map((s) => ({ ...s, imagen: `https://picsum.photos/seed/${s.id}/80` }));

/** Simula la búsqueda en la API. */
async function buscar(e: Event) {
  const buscador = e.currentTarget as LrBuscador;
  const { texto } = (e as CustomEvent<DetalleTexto>).detail;
  buscador.cargando = true;
  await new Promise((r) => setTimeout(r, 400));
  buscador.sugerencias = catalogo.filter((s) => s.texto.toLowerCase().includes(texto.toLowerCase()));
  buscador.cargando = false;
}

const meta: Meta = {
  title: 'Catálogo/Buscador',
  id: 'buscador',
  component: 'lr-buscador',
  parameters: {
    ...docsDe(paquete, 'lr-buscador'),
    docs: { ...docsDe(paquete, 'lr-buscador').docs, story: { height: '420px' } },
  },
  args: { placeholder: 'Buscar productos', verTodo: true, minimo: 2 },
  render: (args) => html`<div style="max-width: 520px">
    <p style="margin:0 0 .75rem;color:#6b7280">Prueba con «caf», «taza» o «xyz».</p>
    <lr-buscador placeholder=${args.placeholder} ?ver-todo=${args.verTodo} minimo=${args.minimo} @buscar-texto=${buscar}></lr-buscador>
  </div>`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};
