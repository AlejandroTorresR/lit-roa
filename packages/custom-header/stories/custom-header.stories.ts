import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/custom-header';
import '@lit-roa/barra-anuncio';
import type { LigaHeader, LrCustomHeader } from '@lit-roa/custom-header';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';
import logo from '../demo/public/logo.svg?url';

const ligas: LigaHeader[] = [
  { texto: 'Inicio', href: '/' },
  {
    texto: 'Café',
    href: '/cafe',
    columnas: [
      { titulo: 'Por tipo', ligas: [{ texto: 'Grano entero', href: '/cafe/grano' }, { texto: 'Molido', href: '/cafe/molido' }, { texto: 'Cápsulas', href: '/cafe/capsulas' }, { texto: 'Descafeinado', href: '/cafe/descafeinado' }] },
      { titulo: 'Por origen', ligas: [{ texto: 'Chiapas', href: '/cafe/chiapas' }, { texto: 'Veracruz', href: '/cafe/veracruz' }, { texto: 'Oaxaca', href: '/cafe/oaxaca' }] },
      { titulo: 'Por tueste', ligas: [{ texto: 'Claro', href: '/cafe/claro' }, { texto: 'Medio', href: '/cafe/medio' }, { texto: 'Oscuro', href: '/cafe/oscuro' }] },
    ],
    promo: { titulo: 'Nueva cosecha de Chiapas', texto: 'Tueste medio · notas a chocolate', href: '/cafe/chiapas', id: 'promo-chiapas' },
  },
  {
    texto: 'Accesorios',
    href: '/accesorios',
    hijos: [{ texto: 'Prensas francesas', href: '/accesorios/prensas' }, { texto: 'Molinos', href: '/accesorios/molinos' }, { texto: 'Tazas', href: '/accesorios/tazas' }],
  },
  { texto: 'Regalos', href: '/regalos' },
  { texto: 'Nosotros', href: '/nosotros' },
];

const productos = ['Café de Chiapas 500 g', 'Café de Veracruz 250 g', 'Café descafeinado', 'Prensa francesa 1 L', 'Molino manual'];

/** Sugerencias de búsqueda como las daría la API. */
function buscar(e: Event) {
  const header = e.currentTarget as LrCustomHeader;
  const texto = (e as CustomEvent<{ texto: string }>).detail.texto.toLowerCase();
  header.sugerencias = productos.filter((p) => p.toLowerCase().includes(texto)).map((p, i) => ({ id: String(i), texto: p, precio: 189 + i * 40 }));
}

const relleno = html`<div style="padding:1rem;display:grid;gap:1rem">
  <div style="height:260px;border-radius:16px;background:linear-gradient(120deg,#1e3a8a55,#7c2d1255)"></div>
  <div class="rejilla">${Array.from({ length: 8 }, () => html`<div style="height:140px;border-radius:12px;background:#e7e2d9"></div>`)}</div>
</div>`;

const meta: Meta = {
  title: 'Navegación/Header',
  id: 'custom-header',
  component: 'lr-custom-header',
  parameters: { ...docsDe(paquete, 'lr-custom-header'), layout: 'fullscreen' },
  args: {
    nombre: 'Café Roa',
    logo,
    ligas,
    piezas: 3,
    usuario: 'Ana Ramírez',
    conAvisos: true,
    avisos: 3,
    sinBuscador: false,
    sinCarrito: false,
    sinCuenta: false,
    compacto: false,
  },
  render: (args) => html`<lr-custom-header
      nombre=${args.nombre}
      logo=${args.logo}
      piezas=${args.piezas}
      usuario=${args.usuario}
      avisos=${args.avisos}
      ?con-avisos=${args.conAvisos}
      ?sin-buscador=${args.sinBuscador}
      ?sin-carrito=${args.sinCarrito}
      ?sin-cuenta=${args.sinCuenta}
      ?compacto=${args.compacto}
      .ligas=${args.ligas}
      @buscar-texto=${buscar}
    ></lr-custom-header>
    ${relleno}`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const ConAnuncioYPegajoso: Historia = {
  name: 'Con barra de anuncio, pegajoso y se oculta al bajar',
  render: () => html`<lr-custom-header nombre="Café Roa" logo=${logo} piezas="1" pegajoso ocultar-al-bajar .ligas=${ligas} @buscar-texto=${buscar}>
      <lr-barra-anuncio
        slot="anuncio"
        mensajes='[{"texto":"Envío gratis desde $999","liga":"Ver detalles","href":"/envios"},{"texto":"6 meses sin intereses"}]'
        style="--lr-anuncio-fondo: #14532d"
      ></lr-barra-anuncio>
    </lr-custom-header>
    ${relleno}${relleno}`,
};

export const SinSesion: Historia = {
  name: 'Sin sesión, solo menú',
  render: () => html`<lr-custom-header nombre="Café Roa" logo=${logo} sin-buscador .ligas=${ligas.slice(0, 4)}></lr-custom-header>`,
};

export const Celular: Historia = {
  name: 'En celular',
  render: () => html`<div style="max-width: 390px; margin: 0 auto; border: 1px solid #e5e7eb">
    <lr-custom-header nombre="Café Roa" logo=${logo} piezas="2" .ligas=${ligas} @buscar-texto=${buscar}></lr-custom-header>
  </div>`,
};
