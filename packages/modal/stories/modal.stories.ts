import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/boton';
import '@lit-roa/modal';
import type { LrModal } from '@lit-roa/modal';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

/** El botón abre la modal que tiene a un lado; los botones del pie la cierran. */
const abrir = (e: Event) => ((e.currentTarget as HTMLElement).nextElementSibling as LrModal).abrir();
const cerrar = (e: Event) => (e.currentTarget as HTMLElement).closest<LrModal>('lr-modal')!.cerrar();

const meta: Meta = {
  title: 'Avisos y ventanas/Modal',
  id: 'modal',
  component: 'lr-modal',
  parameters: docsDe(paquete, 'lr-modal'),
  args: { titulo: 'Términos y condiciones', tamano: 'grande', sinBotonCerrar: false, sinCerrarFondo: false },
  render: (args) => html`<lr-boton @click=${abrir}>Abrir modal</lr-boton>
    <lr-modal titulo=${args.titulo} tamano=${args.tamano} ?sin-boton-cerrar=${args.sinBotonCerrar} ?sin-cerrar-fondo=${args.sinCerrarFondo}>
      <p>Al comprar en Café La Roa aceptas estas condiciones. Los pedidos se envían en 2 a 5 días hábiles.</p>
      <p>Puedes devolver productos sin abrir dentro de los 30 días posteriores a la entrega.</p>
      <lr-boton slot="pie" @click=${cerrar}>Aceptar</lr-boton>
    </lr-modal>`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Confirmar: Historia = {
  name: 'Confirmación chica (no cierra al tocar el fondo)',
  render: () => html`<lr-boton variante="contorno" @click=${abrir}>Confirmar eliminación</lr-boton>
    <lr-modal titulo="¿Quitar este producto?" tamano="chico" sin-cerrar-fondo>
      <p>Se quitará «Café de Chiapas 250 g» de tu carrito.</p>
      <lr-boton slot="pie" variante="secundario" @click=${cerrar}>Cancelar</lr-boton>
      <lr-boton slot="pie" variante="peligro" @click=${cerrar}>Quitar</lr-boton>
    </lr-modal>`,
};
