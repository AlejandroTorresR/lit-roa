import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import '@lit-roa/grilla-productos';
import '@lit-roa/tarjeta-producto';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const productos: [string, string, number, number?][] = [
  ['cafe', 'Café de Chiapas 250 g', 189, 220],
  ['taza', 'Taza de barro', 149],
  ['prensa', 'Prensa francesa', 650],
  ['molino', 'Molino manual', 899, 1050],
  ['filtros', 'Filtros de papel (100)', 89],
  ['termo', 'Termo de acero', 420],
  ['chemex', 'Cafetera Chemex', 1290],
  ['granos', 'Café en grano 1 kg', 590],
];

const tarjetas = () =>
  productos.map(
    ([id, nombre, precio, antes]) =>
      html`<lr-tarjeta-producto
        id-producto=${id}
        nombre=${nombre}
        precio=${precio}
        precio-antes=${antes ?? nothing}
        imagen="https://picsum.photos/seed/${id}/400"
      ></lr-tarjeta-producto>`,
  );

const meta: Meta = {
  title: 'Catálogo/Grilla de productos',
  id: 'grilla-productos',
  component: 'lr-grilla-productos',
  parameters: docsDe(paquete, 'lr-grilla-productos'),
  args: { cargando: false, esqueletos: 8, columnas: 4, esqueletoConBoton: false },
  render: (args) => html`<lr-grilla-productos
    ?cargando=${args.cargando}
    esqueletos=${args.esqueletos}
    columnas=${args.columnas ?? nothing}
    ?esqueleto-con-boton=${args.esqueletoConBoton}
    >${tarjetas()}</lr-grilla-productos
  >`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Cargando: Historia = {
  name: 'Cargando (esqueletos)',
  render: () => html`<lr-grilla-productos cargando esqueletos="8" columnas="4" esqueleto-con-boton></lr-grilla-productos>`,
};

export const SinResultados: Historia = {
  name: 'Sin resultados',
  render: () => html`<lr-grilla-productos columnas="4"></lr-grilla-productos>`,
};
