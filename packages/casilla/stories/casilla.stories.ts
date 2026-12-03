import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/casilla';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Formularios/Casilla',
  id: 'casilla',
  component: 'lr-casilla',
  parameters: docsDe(paquete, 'lr-casilla'),
  args: { contenido: 'Quiero recibir promociones por correo', name: 'promociones', marcada: false, interruptor: false },
  decorators: [(historia) => html`<div style="max-width: 560px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const CasillasEInterruptor: Historia = {
  name: 'Casillas e interruptor',
  render: () => html`<div class="tarjeta">
    <lr-casilla name="promociones">Quiero recibir promociones de esta tienda por correo (opcional)</lr-casilla>
    <lr-casilla name="factura" marcada>
      Quiero factura
      <span slot="ayuda">Usaremos los datos fiscales de tu cuenta.</span>
    </lr-casilla>
    <lr-casilla name="terminos" requerido>Acepto los <a href="#terminos">términos y condiciones</a></lr-casilla>
    <lr-casilla interruptor name="regalo">Es para regalo</lr-casilla>
  </div>`,
};

export const DeshabilitadaYError: Historia = {
  name: 'Deshabilitada y con error',
  render: () => html`<div class="tarjeta">
    <lr-casilla deshabilitado>Deshabilitada</lr-casilla>
    <lr-casilla error="Debes aceptar el aviso de privacidad.">Acepto el aviso de privacidad</lr-casilla>
  </div>`,
};
