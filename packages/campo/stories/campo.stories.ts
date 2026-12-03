import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/boton';
import '@lit-roa/campo';
import type { LrCampo } from '@lit-roa/campo';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Formularios/Campo',
  id: 'campo',
  component: 'lr-campo',
  parameters: docsDe(paquete, 'lr-campo'),
  args: {
    etiqueta: 'Correo',
    tipo: 'email',
    name: 'correo',
    placeholder: 'tu@correo.com',
    ayuda: 'Te mandamos ahí la confirmación.',
    error: '',
    requerido: true,
  },
  decorators: [(historia) => html`<div style="max-width: 480px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Tipos: Historia = {
  name: 'Tipos, ayuda y error',
  render: () => html`<div class="pila">
    <lr-campo etiqueta="Nombre completo" name="nombre" requerido autocomplete="name"></lr-campo>
    <lr-campo etiqueta="Teléfono" tipo="tel" name="telefono" error="El teléfono debe tener 10 dígitos." value="22212"></lr-campo>
    <lr-campo etiqueta="Contraseña" tipo="password" name="clave" minlength="8"></lr-campo>
    <lr-campo etiqueta="Monto" tipo="number" name="monto" min="0"><span slot="inicio">$</span><span slot="fin">MXN</span></lr-campo>
    <lr-campo etiqueta="Notas para el repartidor" tipo="textarea" name="notas"></lr-campo>
    <lr-campo etiqueta="Deshabilitado" deshabilitado value="No se puede cambiar"></lr-campo>
  </div>`,
};

const enviar = (e: Event) => {
  e.preventDefault();
  const formulario = e.target as HTMLFormElement;
  [...formulario.querySelectorAll<LrCampo>('lr-campo')].forEach((c) => c.reportValidity());
};

export const Formulario: Historia = {
  name: 'Formulario con validación',
  render: () => html`<form class="pila" novalidate @submit=${enviar}>
    <lr-campo etiqueta="Nombre completo" name="nombre" requerido autocomplete="name"></lr-campo>
    <lr-campo etiqueta="Correo" tipo="email" name="correo" requerido placeholder="tu@correo.com"></lr-campo>
    <lr-boton tipo="submit">Validar y enviar</lr-boton>
  </form>`,
};
