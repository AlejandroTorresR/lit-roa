import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, formatearPrecio, iconoTrash, tokens } from '@lit-roa/base';
import '@lit-roa/cantidad';
import type { DetalleCambioCantidad } from '@lit-roa/cantidad';

export interface DetalleCambioLinea {
  id: string;
  cantidad: number;
}

export interface DetalleLinea {
  id: string;
}

/**
 * Una línea del carrito: imagen, nombre, variante, precio, selector de
 * cantidad y botón para quitar.
 *
 * @fires cambio-cantidad - `detail`: `{ id, cantidad }`.
 * @fires quitar - `detail`: `{ id }`.
 * @fires ver-producto - Al tocar la imagen o el nombre. `detail`: `{ id }`.
 * @slot extra - Debajo de la variante (ej. "Envío gratis" o avisos de existencias).
 */
@customElement('lr-linea-carrito')
export class LrLineaCarrito extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        padding: 1rem 0;
        border-bottom: 1px solid var(--_color-borde);
      }
      :host(:last-of-type) {
        border-bottom: 0;
      }
      .linea {
        display: grid;
        grid-template-columns: var(--lr-linea-carrito-imagen, 5rem) 1fr auto;
        gap: 0.875rem;
        align-items: start;
      }
      :host([compacta]) .linea {
        grid-template-columns: var(--lr-linea-carrito-imagen, 4rem) 1fr auto;
      }
      .imagen {
        display: block;
        aspect-ratio: 1;
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-borde);
        overflow: hidden;
        cursor: pointer;
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .info {
        min-width: 0;
        display: grid;
        gap: 0.25rem;
      }
      a {
        color: inherit;
        text-decoration: none;
        font-weight: 600;
        line-height: 1.35;
      }
      a:hover {
        text-decoration: underline;
      }
      a:focus-visible,
      .imagen:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .variante,
      .unitario {
        color: var(--_color-texto-suave);
        font-size: 0.8125rem;
      }
      .controles {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-top: 0.375rem;
      }
      .quitar {
        all: unset;
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.375rem;
        border-radius: 6px;
        color: var(--_color-texto-suave);
        font-size: 0.8125rem;
        cursor: pointer;
      }
      .quitar:hover {
        color: var(--lr-color-peligro, #dc2626);
        background: #fef2f2;
      }
      .quitar:focus-visible {
        outline: 2px solid var(--_color-primario);
      }
      .quitar svg {
        font-size: 1.125rem;
      }
      .precios {
        text-align: right;
        white-space: nowrap;
      }
      .total {
        font-weight: 700;
      }
      .antes {
        display: block;
        color: var(--_color-texto-suave);
        text-decoration: line-through;
        font-size: 0.8125rem;
      }
      .texto-quitar {
        display: var(--_texto-quitar, inline);
      }
      :host([compacta]) {
        --_texto-quitar: none;
      }
    `,
  ];

  @property({ attribute: 'id-producto' }) idProducto = '';

  @property() nombre = '';

  /** Texto de la variante, ej. "Molido · 250 g". */
  @property() variante = '';

  @property() imagen = '';

  /** Precio unitario. */
  @property({ type: Number }) precio = 0;

  /** Precio unitario antes del descuento. */
  @property({ type: Number, attribute: 'precio-antes' }) precioAntes?: number;

  @property({ type: Number }) cantidad = 1;

  /** Máximo para el selector (existencias). */
  @property({ type: Number }) max?: number;

  @property() moneda = 'MXN';

  /** Liga al producto (solo viaja en el evento; el sitio navega). */
  @property() href = '';

  /** Sin cambiar cantidad ni quitar (ej. en el resumen del checkout). */
  @property({ type: Boolean, attribute: 'solo-lectura' }) soloLectura = false;

  /** Imagen más chica y botón de quitar solo con ícono, para el mini carrito. */
  @property({ type: Boolean, reflect: true }) compacta = false;

  override render() {
    const total = this.precio * this.cantidad;
    const conDescuento = this.precioAntes !== undefined && this.precioAntes > this.precio;
    return html`<div class="linea" part="linea">
      <span class="imagen" role="link" tabindex="-1" aria-hidden="true" @click=${this.verProducto}>
        ${this.imagen ? html`<img src=${this.imagen} alt="" loading="lazy" />` : nothing}
      </span>
      <div class="info">
        <a href=${this.href || '#'} @click=${this.verProducto}>${this.nombre}</a>
        ${this.variante ? html`<span class="variante">${this.variante}</span>` : nothing}
        ${this.cantidad > 1 || this.soloLectura
          ? html`<span class="unitario">${this.soloLectura ? `${this.cantidad} × ` : ''}${formatearPrecio(this.precio, this.moneda)} c/u</span>`
          : nothing}
        <slot name="extra"></slot>
        ${this.soloLectura
          ? nothing
          : html`<div class="controles">
              <lr-cantidad
                tamano="chico"
                .valor=${this.cantidad}
                .max=${this.max}
                etiqueta="Cantidad de ${this.nombre}"
                @cambio=${this.alCambiarCantidad}
              ></lr-cantidad>
              <button class="quitar" aria-label="Quitar ${this.nombre}" @click=${this.quitar}>
                ${iconoTrash}<span class="texto-quitar">Quitar</span>
              </button>
            </div>`}
      </div>
      <div class="precios">
        <span class="total">${formatearPrecio(total, this.moneda)}</span>
        ${conDescuento ? html`<span class="antes">${formatearPrecio(this.precioAntes! * this.cantidad, this.moneda)}</span>` : nothing}
      </div>
    </div>`;
  }

  private alCambiarCantidad(evento: CustomEvent<DetalleCambioCantidad>) {
    evento.stopPropagation();
    this.cantidad = evento.detail.valor;
    emitir<DetalleCambioLinea>(this, 'cambio-cantidad', { id: this.idProducto, cantidad: this.cantidad });
  }

  private quitar() {
    emitir<DetalleLinea>(this, 'quitar', { id: this.idProducto });
  }

  private verProducto(evento: MouseEvent) {
    if (this.href && (evento.ctrlKey || evento.metaKey)) return;
    evento.preventDefault();
    emitir<DetalleLinea>(this, 'ver-producto', { id: this.idProducto });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-linea-carrito': LrLineaCarrito;
  }
}
