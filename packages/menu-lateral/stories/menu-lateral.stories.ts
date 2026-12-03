import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/boton';
import '@lit-roa/menu-lateral';
import type { LigaMenu, LrMenuLateral } from '@lit-roa/menu-lateral';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';
import logo from '../demo/public/logo.svg?url';

const ligas: LigaMenu[] = [
  { texto: 'Comunidad', hijos: [{ texto: 'Tienda', href: '/products' }, { texto: 'Eventos', href: '/events' }, { texto: 'Tiendas', href: '/places' }] },
  {
    texto: 'Yu-Gi-Oh!',
    hijos: [{ texto: 'Todas las cartas', href: '/cards/yugioh' }, { texto: 'Mazos', href: '/decks' }, { texto: 'Calculadora', href: '/calc-online' }],
  },
  { texto: 'Admin', hijos: [{ grupo: 'Contenido' }, { texto: 'Todos los eventos', href: '/events/all' }, { grupo: 'Personas' }, { texto: 'Duelistas', href: '/duelists' }] },
  { texto: 'Contacto', href: '/contacto' },
];

const oscuro = [
  '--lr-menu-fondo: #18181d',
  '--lr-menu-submenu-fondo: #111115',
  '--lr-menu-texto: #ffffff',
  '--lr-menu-texto-sub: #d1d5db',
  '--lr-menu-grupo: #9ca3af',
  '--lr-menu-linea: #ffffff14',
  '--lr-menu-linea-pie: #ffffff26',
  '--lr-menu-cabecera-fondo: #0f0f12',
  '--lr-menu-cabecera-texto: #ffffff',
  '--lr-menu-capa: rgb(0 0 0 / 0.6)',
].join(';');

/** Abre el menú que está junto al botón. */
const abrir = (e: Event) => ((e.currentTarget as HTMLElement).nextElementSibling as LrMenuLateral).abrir();

const meta: Meta = {
  title: 'Navegación/Menú lateral',
  id: 'menu-lateral',
  component: 'lr-menu-lateral',
  parameters: docsDe(paquete, 'lr-menu-lateral'),
  args: { nombre: 'Café Roa', logo, ligas, desplegarPrimero: false },
  render: (args) => html`<lr-boton @click=${abrir}>Abrir menú</lr-boton>
    <lr-menu-lateral nombre=${args.nombre} logo=${args.logo} ?desplegar-primero=${args.desplegarPrimero} .ligas=${args.ligas}></lr-menu-lateral>`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Claro' };

export const Oscuro: Historia = {
  name: 'Oscuro (solo con variables) y pie',
  render: () => html`<lr-boton @click=${abrir}>Abrir menú oscuro</lr-boton>
    <lr-menu-lateral style=${oscuro} desplegar-primero nombre="Duelist" logo=${logo} .ligas=${ligas}>
      <div slot="pie" style="display:flex;gap:1rem;font-size:.85rem">
        <a href="/privacidad" style="color:inherit;opacity:.7;text-decoration:none">Privacidad</a>
        <a href="/terminos" style="color:inherit;opacity:.7;text-decoration:none">Términos</a>
      </div>
    </lr-menu-lateral>`,
};
