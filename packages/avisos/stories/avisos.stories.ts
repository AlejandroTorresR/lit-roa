import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/boton';
import { mostrarAviso, type OpcionesAviso, type TipoAviso } from '@lit-roa/avisos';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const mensajes: Record<TipoAviso, OpcionesAviso> = {
  exito: { tipo: 'exito', titulo: 'Agregado al carrito', mensaje: 'Café de Chiapas 250 g', accion: 'Ver carrito', id: 'carrito' },
  info: { tipo: 'info', mensaje: 'Tu pedido #1042 va en camino.' },
  aviso: { tipo: 'aviso', mensaje: 'Solo quedan 2 piezas de este producto.' },
  error: { tipo: 'error', titulo: 'No se pudo pagar', mensaje: 'Revisa los datos de tu tarjeta.', duracion: 0 },
};

const meta: Meta = {
  title: 'Avisos y ventanas/Avisos',
  id: 'avisos',
  component: 'lr-avisos',
  parameters: {
    docs: {
      ...docsDe(paquete, 'lr-avisos').docs,
      description: {
        component:
          docsDe(paquete, 'lr-avisos').docs.description.component +
          '\n\nDesde el sitio se llama `mostrarAviso({ tipo, titulo, mensaje, accion })`; usa el primer `<lr-avisos>` de la página o crea uno.',
      },
    },
  },
  args: { posicion: 'abajo-derecha', maximo: 4 },
  render: (args) => html`<div class="fila">
      <lr-boton @click=${() => mostrarAviso(mensajes.exito)}>Éxito con acción</lr-boton>
      <lr-boton variante="secundario" @click=${() => mostrarAviso(mensajes.info)}>Info</lr-boton>
      <lr-boton variante="secundario" @click=${() => mostrarAviso(mensajes.aviso)}>Aviso</lr-boton>
      <lr-boton variante="peligro" @click=${() => mostrarAviso(mensajes.error)}>Error (no se quita solo)</lr-boton>
    </div>
    <lr-avisos posicion=${args.posicion} maximo=${args.maximo}></lr-avisos>`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Mostrar avisos' };
