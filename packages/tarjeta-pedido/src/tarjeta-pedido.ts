import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, formatearPrecio, iconoChevronRight, iconoPackage, tokens } from '@lit-roa/base';
import '@lit-roa/etiqueta';

export type TonoEstado = 'neutral' | 'primario' | 'exito' | 'aviso' | 'peligro' | 'info';

export interface DetalleVerPedido {
  numero: string;
  href: string;
}

/**
 * Tarjeta de un pedido para "Mis pedidos": número, fecha, estado, lo que
 * se compró y el total. El sitio decide el texto y el color del estado.
 *
 * Con `href` toda la tarjeta se puede tocar (los botones del slot no);
 * antes de abrir la liga lanza `ver-pedido` y si el
 * sitio llama `preventDefault()` la liga no se abre y el sitio navega.
 *
 * @fires ver-pedido - `detail`: `{ numero, href }`. Cancelable.
 * @slot - Contenido extra abajo (por ejemplo, un botón "Pagar ahora").
 */
@customElement('lr-tarjeta-pedido')
export class LrTarjetaPedido extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      .tarjeta {
        position: relative;
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        grid-template-areas:
          'imagenes cabeza total'
          'imagenes resumen total'
          'extra extra extra';
        gap: 0.25rem 1rem;
        align-items: center;
        padding: 1rem 1.125rem;
        border: 1px solid var(--_color-borde);
        border-radius: var(--_radio);
        background: var(--lr-tarjeta-pedido-fondo, var(--_color-fondo));
        transition: border-color 0.12s, box-shadow 0.12s;
      }
      .tarjeta:has(.liga):hover {
        border-color: #d1d5db;
        box-shadow: var(--_sombra);
      }
      .tarjeta:has(.liga:focus-visible) {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .liga {
        color: inherit;
        text-decoration: none;
        outline: 0;
      }
      /* Toda la tarjeta se puede tocar, pero la liga es solo el número. */
      .liga::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
      }
      .imagenes {
        grid-area: imagenes;
        display: flex;
      }
      .imagenes img,
      .sin-imagen {
        width: 3.25rem;
        height: 3.25rem;
        border-radius: calc(var(--_radio) / 1.5);
        border: 2px solid var(--_color-fondo);
        object-fit: cover;
        background: #f3f4f6;
      }
      .imagenes img + img {
        margin-left: -1.25rem;
      }
      .sin-imagen {
        display: grid;
        place-items: center;
        color: var(--_color-texto-suave);
        font-size: 1.5rem;
      }
      .cabeza {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 0.625rem;
        min-width: 0;
        grid-area: cabeza;
      }
      .numero {
        font-weight: 700;
      }
      .fecha {
        font-size: 0.8125rem;
        color: var(--_color-texto-suave);
      }
      .resumen {
        grid-area: resumen;
        min-width: 0;
        font-size: 0.875rem;
        color: var(--_color-texto-suave);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .total {
        grid-area: total;
        display: flex;
        align-items: center;
        gap: 0.375rem;
        font-weight: 700;
        white-space: nowrap;
      }
      .flecha {
        display: grid;
        color: var(--_color-texto-suave);
        font-size: 1.125rem;
      }
      .extra {
        position: relative;
        z-index: 1;
        grid-area: extra;
      }
      .extra.vacia {
        display: none;
      }
      @container (max-width: 420px) {
        .tarjeta {
          grid-template-columns: auto minmax(0, 1fr);
          grid-template-areas:
            'imagenes cabeza'
            'imagenes total'
            'resumen resumen'
            'extra extra';
        }
        .resumen {
          margin-top: 0.375rem;
        }
      }
      :host {
        container-type: inline-size;
      }
    `,
  ];

  /** Número del pedido, ej. "A-1042". */
  @property() numero = '';

  /** Fecha en ISO ("2026-10-28T17:20:00Z") o ya como texto. */
  @property() fecha = '';

  /** Texto del estado ("Enviado"). */
  @property() estado = '';

  @property({ attribute: 'tono-estado' }) tonoEstado: TonoEstado = 'neutral';

  /** Total en pesos (no en centavos). */
  @property({ type: Number }) total?: number;

  @property() moneda = 'MXN';

  /** Lo que se compró, ej. "Café de Chiapas, Taza de barro y 2 más". */
  @property() resumen = '';

  /** Hasta 3 miniaturas. Como atributo, en JSON. */
  @property({ type: Array }) imagenes: string[] = [];

  @property() href = '';

  @state() private conExtra = false;

  override render() {
    const contenido = html`
      <div class="imagenes" aria-hidden="true">
        ${this.imagenes.length
          ? this.imagenes.slice(0, 3).map((src) => html`<img src=${src} alt="" loading="lazy" />`)
          : html`<span class="sin-imagen">${iconoPackage}</span>`}
      </div>
      <div class="cabeza">
        ${this.href
          ? html`<a class="liga numero" href=${this.href} @click=${this.alTocar}>Pedido ${this.numero}</a>`
          : html`<span class="numero">Pedido ${this.numero}</span>`}
        ${this.estado
          ? html`<lr-etiqueta variante=${this.tonoEstado} punto>${this.estado}</lr-etiqueta>`
          : nothing}
      </div>
      <div class="total">
        ${this.total !== undefined ? formatearPrecio(this.total, this.moneda) : nothing}
        ${this.href ? html`<span class="flecha" aria-hidden="true">${iconoChevronRight}</span>` : nothing}
      </div>
      <div class="resumen">
        ${this.fecha ? html`<span class="fecha">${this.textoFecha()}</span>` : nothing}
        ${this.fecha && this.resumen ? ' · ' : nothing}${this.resumen}
      </div>
      <div class="extra ${this.conExtra ? '' : 'vacia'}">
        <slot @slotchange=${(e: Event) => (this.conExtra = (e.target as HTMLSlotElement).assignedNodes().some((n) => n.nodeType === 1 || n.textContent?.trim()))}></slot>
      </div>
    `;
    return html`<div class="tarjeta" part="tarjeta">${contenido}</div>`;
  }

  private textoFecha() {
    const fecha = new Date(this.fecha);
    if (Number.isNaN(fecha.getTime())) return this.fecha;
    return new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }).format(fecha);
  }

  private alTocar(e: MouseEvent) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    if (!emitir<DetalleVerPedido>(this, 'ver-pedido', { numero: this.numero, href: this.href })) e.preventDefault();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-tarjeta-pedido': LrTarjetaPedido;
  }
}
