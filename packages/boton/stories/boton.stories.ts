import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/boton';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

const meta: Meta = {
  title: 'Básicos/Botón',
  id: 'boton',
  component: 'lr-boton',
  parameters: docsDe(paquete, 'lr-boton'),
  args: { contenido: 'Agregar al carrito', variante: 'primario', tamano: 'mediano' },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Variantes: Historia = {
  render: () => html`<div class="fila">
    <lr-boton>Agregar al carrito</lr-boton>
    <lr-boton variante="secundario">Seguir comprando</lr-boton>
    <lr-boton variante="contorno">Ver detalles</lr-boton>
    <lr-boton variante="texto">Cancelar</lr-boton>
    <lr-boton variante="peligro">Eliminar</lr-boton>
    <lr-boton variante="contorno-peligro">Archivar</lr-boton>
  </div>
  <p>Texto con una <lr-boton variante="enlace">liga dentro</lr-boton> del párrafo.</p>`,
};

export const TamanosYEstados: Historia = {
  name: 'Tamaños, estados y liga',
  render: () => html`<div class="fila">
    <lr-boton tamano="chico">Chico</lr-boton>
    <lr-boton>Mediano</lr-boton>
    <lr-boton tamano="grande">Grande</lr-boton>
    <lr-boton deshabilitado>Deshabilitado</lr-boton>
    <lr-boton cargando>Pagando…</lr-boton>
    <lr-boton href="#liga" variante="contorno">Soy una liga</lr-boton>
  </div>`,
};

export const Formulario: Historia = {
  name: 'Bloque y enviar formulario',
  render: () => html`<form @submit=${(e: Event) => e.preventDefault()} style="max-width: 420px">
    <input name="correo" value="hola@cafelaroa.mx" style="padding:.6rem;margin-bottom:.75rem;width:100%;box-sizing:border-box" />
    <input name="nombre" placeholder="Enter también envía" style="padding:.6rem;margin-bottom:.75rem;width:100%;box-sizing:border-box" />
    <lr-boton tipo="submit" bloque tamano="grande">Enviar formulario</lr-boton>
  </form>`,
};
