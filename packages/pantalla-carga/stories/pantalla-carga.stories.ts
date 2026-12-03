import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@lit-roa/pantalla-carga';
import type { LrPantallaCarga } from '@lit-roa/pantalla-carga';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';
import logo from '../demo/logo.svg?url';

/**
 * Los tiempos de la pantalla cuentan desde que abrió la página; aquí se
 * recorren a "ahora" para que la historia se vea cada vez que se abre.
 */
function pantalla(texto: string, quitarEn: number | null): HTMLElement {
  const contenedor = document.createElement('div');
  contenedor.innerHTML = `<p style="margin:0 0 .75rem;color:#6b7280">La pantalla cubre todo el sitio. ${
    quitarEn === null ? 'Esta nunca recibe respuesta: se quita por el tope a los 5 s.' : `Se quita a los ${quitarEn / 1000} s.`
  }</p><button type="button">Repetir</button>`;
  const poner = () => {
    contenedor.querySelector('lr-pantalla-carga')?.remove();
    const p = document.createElement('lr-pantalla-carga') as LrPantallaCarga;
    p.texto = texto;
    const ahora = performance.now();
    p.avisoMs = ahora + 1500;
    p.topeMs = ahora + 5000;
    p.innerHTML = `<img src="${logo}" alt="Tienda demo" />`;
    contenedor.append(p);
    if (quitarEn !== null) setTimeout(() => (p.listo = true), quitarEn);
  };
  contenedor.querySelector('button')!.addEventListener('click', poner);
  poner();
  return contenedor;
}

const meta: Meta = {
  title: 'Avisos y ventanas/Pantalla de carga',
  id: 'pantalla-carga',
  component: 'lr-pantalla-carga',
  parameters: {
    docs: { ...docsDe(paquete, 'lr-pantalla-carga').docs, story: { inline: false, iframeHeight: 320 } },
  },
  args: { texto: 'Cargando la tienda…' },
  render: (args) => pantalla(args.texto, 3000),
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = { name: 'Se quita cuando el sitio está listo' };

export const PorTope: Historia = {
  name: 'Sin respuesta (se quita por el tope)',
  render: () => pantalla('Cargando la tienda…', null),
};
