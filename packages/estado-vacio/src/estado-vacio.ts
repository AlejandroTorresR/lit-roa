import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import {
  emitir,
  estilosBase,
  iconoAlertCircle,
  iconoCalendar,
  iconoPackage,
  iconoReceipt,
  iconoSearch,
  iconoShoppingBag,
  iconoShoppingCart,
  tokens,
} from '@lit-roa/base';

export type IconoEstadoVacio = 'bolsa' | 'carrito' | 'pedidos' | 'paquete' | 'busqueda' | 'calendario' | 'error' | 'ninguno';

export interface DetalleAccionVacio {
  href: string;
}

const iconos: Record<Exclude<IconoEstadoVacio, 'ninguno'>, TemplateResult> = {
  bolsa: iconoShoppingBag,
  carrito: iconoShoppingCart,
  pedidos: iconoReceipt,
  paquete: iconoPackage,
  busqueda: iconoSearch,
  calendario: iconoCalendar,
  error: iconoAlertCircle,
};

/**
 * Mensaje para cuando no hay nada que mostrar: "Tu carrito está vacío",
 * "Todavía no tienes pedidos", "Sin resultados". Lleva ícono, título,
 * texto y un botón opcional.
 *
 * El botón con `href` es una liga normal, pero antes lanza `accion`; si el
 * sitio llama `preventDefault()` la liga no se abre y el sitio navega.
 *
 * @fires accion - Al tocar el botón. `detail`: `{ href }`. Cancelable.
 * @slot - Contenido extra debajo del texto (por ejemplo, otros botones).
 * @slot icono - Reemplaza el ícono.
 */
@customElement('lr-estado-vacio')
export class LrEstadoVacio extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        text-align: center;
      }
      .contenedor {
        display: grid;
        justify-items: center;
        gap: 0.5rem;
        padding: calc(var(--_espacio) * 2.5) var(--_espacio);
      }
      :host([compacto]) .contenedor {
        padding: var(--_espacio);
      }
      .icono {
        display: grid;
        place-items: center;
        width: 4rem;
        height: 4rem;
        margin-bottom: 0.5rem;
        border-radius: 50%;
        background: var(--lr-estado-vacio-fondo, color-mix(in srgb, var(--_color-primario) 9%, transparent));
        color: var(--lr-estado-vacio-icono, var(--_color-primario));
        font-size: 1.875rem;
      }
      :host([compacto]) .icono {
        width: 3rem;
        height: 3rem;
        font-size: 1.375rem;
      }
      h2 {
        margin: 0;
        font-size: 1.125rem;
        font-weight: 700;
      }
      p {
        margin: 0;
        max-width: 32rem;
        color: var(--_color-texto-suave);
        font-size: 0.9375rem;
      }
      .accion {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 2.75rem;
        margin-top: 0.75rem;
        padding: 0 1.25rem;
        border: 0;
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
        font: inherit;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
      }
      .accion:hover {
        filter: brightness(1.08);
      }
      .accion:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      ::slotted(*) {
        margin-top: 0.75rem;
      }
    `,
  ];

  @property() icono: IconoEstadoVacio = 'bolsa';

  @property() titulo = '';

  @property() texto = '';

  /** Texto del botón; sin texto no hay botón. */
  @property() accion = '';

  /** Con `href` el botón es una liga. */
  @property() href = '';

  /** Menos espacio, para paneles chicos como el mini carrito. */
  @property({ type: Boolean, reflect: true }) compacto = false;

  override render() {
    return html`<div class="contenedor" part="contenedor">
      ${this.icono === 'ninguno'
        ? nothing
        : html`<div class="icono" aria-hidden="true"><slot name="icono">${iconos[this.icono] ?? iconos.bolsa}</slot></div>`}
      ${this.titulo ? html`<h2 part="titulo">${this.titulo}</h2>` : nothing}
      ${this.texto ? html`<p>${this.texto}</p>` : nothing}
      ${this.accion
        ? this.href
          ? html`<a class="accion" part="accion" href=${this.href} @click=${this.alTocar}>${this.accion}</a>`
          : html`<button class="accion" part="accion" type="button" @click=${this.alTocar}>${this.accion}</button>`
        : nothing}
      <slot></slot>
    </div>`;
  }

  private alTocar(e: MouseEvent) {
    // Ctrl/Cmd + clic abre la liga en otra pestaña sin avisar al sitio.
    if (this.href && (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0)) return;
    if (!emitir<DetalleAccionVacio>(this, 'accion', { href: this.href })) e.preventDefault();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-estado-vacio': LrEstadoVacio;
  }
}
