import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/boton';
import '@lit-roa/resumen-pedido';
import type { DetalleCupon, LrResumenPedido } from '@lit-roa/resumen-pedido';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

/** Simula la API de cupones: solo existe CAFE10. */
async function aplicarCupon(e: Event) {
  const resumen = e.currentTarget as LrResumenPedido;
  const { codigo } = (e as CustomEvent<DetalleCupon>).detail;
  resumen.errorCupon = '';
  resumen.cuponCargando = true;
  await new Promise((r) => setTimeout(r, 600));
  resumen.cuponCargando = false;
  if (codigo === 'CAFE10') {
    resumen.cuponAplicado = codigo;
    resumen.descuento = 52.7;
  } else {
    resumen.errorCupon = 'Ese código no existe o ya venció.';
  }
}

function quitarCupon(e: Event) {
  const resumen = e.currentTarget as LrResumenPedido;
  resumen.cuponAplicado = '';
  resumen.descuento = 0;
}

const meta: Meta = {
  title: 'Carrito y pedidos/Resumen del pedido',
  id: 'resumen-pedido',
  component: 'lr-resumen-pedido',
  parameters: docsDe(paquete, 'lr-resumen-pedido'),
  args: { subtotal: 1250, envio: 99, descuento: 0, piezas: 3, mostrarMoneda: false, conCupon: false },
  decorators: [(historia) => html`<div style="max-width: 420px">${historia()}</div>`],
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const CarritoConCupon: Historia = {
  name: 'Carrito con cupón (prueba CAFE10)',
  render: () => html`<lr-resumen-pedido subtotal="527" piezas="3" con-cupon @aplicar-cupon=${aplicarCupon} @quitar-cupon=${quitarCupon}>
    <lr-boton slot="acciones" bloque tamano="grande">Ir a pagar</lr-boton>
    <lr-boton slot="acciones" bloque variante="texto">Seguir comprando</lr-boton>
    <span slot="nota">Precios con IVA incluido.</span>
  </lr-resumen-pedido>`,
};

export const Checkout: Historia = {
  name: 'Checkout con envío gratis y cargos',
  render: () =>
    html`<lr-resumen-pedido subtotal="1250" envio="0" descuento="125" cupon-aplicado="BIENVENIDA" cargos='[{"concepto":"Propina","monto":50}]' mostrar-moneda></lr-resumen-pedido>`,
};
