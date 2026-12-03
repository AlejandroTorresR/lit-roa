import type { Preview, WebComponentsRenderer } from '@storybook/web-components-vite';
import type { ArgsStoryFn } from 'storybook/internal/types';
import { html } from 'lit';
import { action } from 'storybook/actions';
import { argTypesDe, camposDe, descripcionDe, todosLosEventos } from './manifiesto';

/**
 * Dibuja el componente con los controles. Los valores simples van como
 * atributos (así salen en "Show code"); listas y objetos, como propiedad.
 * `contenido` es el HTML que va dentro (slots).
 */
const render: ArgsStoryFn<WebComponentsRenderer> = (args, { component }) => {
  const elemento = document.createElement(component!);
  const campos = camposDe(component!);
  for (const [clave, valor] of Object.entries(args)) {
    if (clave === 'contenido') {
      elemento.innerHTML = String(valor ?? '');
      continue;
    }
    const campo = campos.get(clave);
    if (!campo || valor === undefined || valor === null) continue;
    if (!campo.attribute) (elemento as unknown as Record<string, unknown>)[clave] = valor;
    else if (typeof valor === 'boolean') elemento.toggleAttribute(campo.attribute, valor);
    else if (typeof valor === 'object') elemento.setAttribute(campo.attribute, JSON.stringify(valor));
    else if (valor !== '') elemento.setAttribute(campo.attribute, String(valor));
  }
  return elemento;
};

// Todos los eventos de los componentes aparecen en la pestaña "Actions".
for (const nombre of [...todosLosEventos(), 'change']) {
  const registrar = action(nombre);
  document.addEventListener(nombre, (e) =>
    registrar(e instanceof CustomEvent ? e.detail : (e.target as { value?: unknown } | null)?.value),
  );
}

const colores: Record<string, string> = {
  azul: '#1d4ed8',
  verde: '#2f6b4f',
  naranja: '#c2410c',
  morado: '#6d28d9',
  negro: '#111827',
};
const radios: Record<string, string> = { normal: '0.75rem', recto: '0.25rem', redondo: '1.25rem' };

const preview: Preview = {
  render,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { expanded: true, sort: 'none' },
    docs: {
      extractArgTypes: argTypesDe,
      extractComponentDescription: descripcionDe,
      source: { excludeDecorators: true },
      toc: true,
    },
    options: {
      storySort: {
        order: ['Inicio', 'Básicos', 'Formularios', 'Catálogo', 'Carrito y pedidos', 'Navegación', 'Portada y promociones', 'Avisos y ventanas'],
      },
    },
  },
  globalTypes: {
    color: {
      description: 'Color primario (--lr-color-primario)',
      toolbar: {
        title: 'Color',
        icon: 'paintbrush',
        items: [
          { value: 'azul', title: 'Azul (por omisión)' },
          { value: 'verde', title: 'Verde' },
          { value: 'naranja', title: 'Naranja' },
          { value: 'morado', title: 'Morado' },
          { value: 'negro', title: 'Negro' },
        ],
        dynamicTitle: true,
      },
    },
    radio: {
      description: 'Redondeo de esquinas (--lr-radio)',
      toolbar: {
        title: 'Esquinas',
        icon: 'circlehollow',
        items: [
          { value: 'normal', title: 'Normales (por omisión)' },
          { value: 'recto', title: 'Rectas' },
          { value: 'redondo', title: 'Redondas' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { color: 'azul', radio: 'normal' },
  // Aplica el tema elegido en la barra con las mismas variables que usa un sitio.
  decorators: [
    (historia, { globals }) =>
      html`<div
        class="lr-tema"
        style="--lr-color-primario: ${colores[globals.color] ?? colores.azul}; --lr-radio: ${radios[globals.radio] ?? radios.normal}"
      >
        ${historia()}
      </div>`,
  ],
};

export default preview;
