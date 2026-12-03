import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/custom-footer';
import type { ContactoFooter, GrupoFooter, MetodoPago, RedFooter } from '@lit-roa/custom-footer';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';
import logo from '../demo/logo.svg?url';

const grupos: GrupoFooter[] = [
  {
    titulo: 'Tienda',
    enlaces: [
      { texto: 'Productos', href: '/productos' },
      { texto: 'Servicios', href: '/servicios' },
      { texto: 'Eventos', href: '/eventos' },
      { texto: 'Ofertas', href: '/ofertas' },
    ],
  },
  {
    titulo: 'Ayuda',
    enlaces: [
      { texto: 'Preguntas frecuentes', href: '/ayuda' },
      { texto: 'Envíos y entregas', id: 'envios' },
      { texto: 'Devoluciones', id: 'devoluciones' },
      { texto: 'Contacto', href: '/contacto' },
    ],
  },
  {
    titulo: 'Legal',
    enlaces: [
      { texto: 'Aviso de privacidad', id: 'privacidad' },
      { texto: 'Términos y condiciones', id: 'terminos' },
    ],
  },
];
const redes: RedFooter[] = [
  { red: 'facebook', url: 'https://facebook.com/' },
  { red: 'instagram', url: 'https://instagram.com/' },
  { red: 'tiktok', url: 'https://tiktok.com/' },
  { red: 'whatsapp', url: 'https://wa.me/522221234567' },
  { red: 'youtube', url: 'https://youtube.com/' },
];
const contacto: ContactoFooter = {
  direccion: 'Av. Juárez 2915, Col. La Paz, Puebla, Pue.',
  telefono: '222 123 4567',
  correo: 'hola@cafelaroa.mx',
  horario: 'Lun a sáb 8:00–20:00',
};
const metodosPago: MetodoPago[] = ['visa', 'mastercard', 'amex', 'mercado-pago'];

const boletin = html`<div
  slot="boletin"
  style="display:flex;flex-wrap:wrap;gap:1rem 1.5rem;align-items:center;justify-content:space-between;padding:1.5rem 1.75rem;border:1px solid #3a3431;border-radius:14px;background:rgb(255 255 255 / .04);color:#e7e5e4"
>
  <div>
    <h3 style="margin:0 0 .25rem;font-size:1.0625rem;color:#fff">Recibe nuestras novedades</h3>
    <p style="margin:0;color:#a8a29e">Ofertas y eventos una vez al mes.</p>
  </div>
  <form @submit=${(e: Event) => e.preventDefault()} style="display:flex;flex-wrap:wrap;gap:.5rem;flex:1 1 320px;max-width:400px">
    <input type="email" placeholder="tu@correo.com" aria-label="Correo" style="flex:1 1 200px;padding:.7rem .9rem;border-radius:9px;border:1px solid #3a3431;background:#1c1917;color:#e7e5e4;font:inherit" />
    <button style="flex:1 0 auto;padding:.7rem 1.1rem;border:0;border-radius:9px;background:#d97706;color:#fff;font:inherit;font-weight:600">Suscribirme</button>
  </form>
</div>`;

const meta: Meta = {
  title: 'Navegación/Footer',
  id: 'custom-footer',
  component: 'lr-custom-footer',
  parameters: { ...docsDe(paquete, 'lr-custom-footer'), layout: 'fullscreen' },
  args: {
    nombre: 'Café La Roa',
    logo,
    descripcion: 'Café de especialidad de Chiapas, tostado cada semana en Puebla.',
    grupos,
    redes,
    contacto,
    metodosPago,
  },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const ConBoletin: Historia = {
  name: 'Con boletín y color propio',
  render: () => html`<lr-custom-footer
    style="--lr-color-primario: #d97706"
    nombre="Café La Roa"
    logo=${logo}
    descripcion="Café de especialidad de Chiapas, tostado cada semana en Puebla."
    .grupos=${grupos}
    .redes=${redes}
    .contacto=${contacto}
    .metodosPago=${metodosPago}
    >${boletin}</lr-custom-footer
  >`,
};

export const Sencillo: Historia = {
  name: 'Sencillo (solo nombre y redes)',
  render: () => html`<lr-custom-footer nombre="Café La Roa" .redes=${redes.slice(0, 2)}></lr-custom-footer>`,
};
