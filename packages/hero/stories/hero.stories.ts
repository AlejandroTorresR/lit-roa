import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/hero';
import type { AnuncioHero, BotonHero } from '@lit-roa/hero';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const botones: BotonHero[] = [
  { texto: 'Ver productos', href: '/productos' },
  { texto: 'Próximos eventos', href: '/eventos' },
];

const anuncios: AnuncioHero[] = [
  {
    id: 'torneo',
    etiqueta: 'sáb 30 nov · 4 pm',
    titulo: 'Torneo regional de temporada',
    texto: 'Inscripción abierta. Premios para el top 8 y sobres para todos los participantes.',
    imagen: 'https://picsum.photos/id/1060/1200/800',
    boton: 'Inscribirme',
    href: '/eventos/torneo-regional',
  },
  {
    id: 'coleccion',
    antetitulo: 'Anuncio',
    titulo: 'Llegó la nueva colección',
    texto: 'Sobres, cajas y mazos de inicio ya disponibles. Aparta tu caja antes del viernes.',
    imagen: 'https://picsum.photos/id/180/1200/800',
    boton: 'Ver la colección',
    href: 'https://ejemplo.com/coleccion',
  },
  { id: 'fundas', antetitulo: 'Anuncio', titulo: '2×1 en fundas este fin de semana' },
];

const meta: Meta = {
  title: 'Portada y promociones/Hero',
  id: 'hero',
  component: 'lr-hero',
  parameters: docsDe(paquete, 'lr-hero'),
  args: {
    disposicion: 'portada',
    anchoCompleto: false,
    portada: 'https://picsum.photos/id/431/1600/700',
    logo: 'https://picsum.photos/id/250/200/200',
    antetitulo: 'Bienvenido a',
    titulo: 'Arena TCG',
    texto: 'Cartas sueltas, sobres y torneos cada semana en el centro de Puebla.',
    botones,
    anuncios,
    intervalo: 7000,
  },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Portada (por omisión)' };

export const Dividido: Historia = { args: { disposicion: 'dividido' } };

export const Escaparate: Historia = { args: { disposicion: 'escaparate' } };

export const PortadaCompleta: Historia = {
  name: 'Portada a todo lo ancho',
  parameters: { layout: 'fullscreen' },
  args: { anchoCompleto: true },
};

export const EscaparateCompleto: Historia = {
  name: 'Escaparate a todo lo ancho',
  parameters: { layout: 'fullscreen' },
  args: { disposicion: 'escaparate', anchoCompleto: true },
};

export const SinPortada: Historia = {
  name: 'Sin portada ni anuncios',
  render: () => html`<lr-hero titulo="Arena TCG" texto="Cartas sueltas, sobres y torneos cada semana." .botones=${botones}></lr-hero>`,
};
