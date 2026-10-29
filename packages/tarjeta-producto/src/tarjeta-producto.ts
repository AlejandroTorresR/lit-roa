import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, formatearPrecio, tokens } from '@lit-roa/base';

export interface DetalleAgregar {
  id: string;
  cantidad: number;
}

/**
 * Tarjeta de producto.
 *
 * @fires agregar-al-carrito - Al tocar el botón. `detail`: `{ id, cantidad }`.
 * @slot etiqueta - Contenido sobre la imagen, por ejemplo "Nuevo" u "Oferta".
 */
@customElement('lr-tarjeta-producto')
export class LrTarjetaProducto extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      article {
        display: flex;
        flex-direction: column;
        height: 100%;
        background: var(--_color-fondo);
        border: 1px solid var(--_color-borde);
        border-radius: var(--_radio);
        box-shadow: var(--_sombra);
        overflow: hidden;
      }
      .imagen {
        position: relative;
        aspect-ratio: 1;
        background: var(--_color-borde);
      }
      .imagen img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .imagen ::slotted(*) {
        position: absolute;
        top: 0.5rem;
        left: 0.5rem;
      }
      .cuerpo {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        flex: 1;
        padding: var(--_espacio);
      }
      h3 {
        margin: 0;
        font-size: 1rem;
        font-weight: 600;
      }
      a {
        color: inherit;
        text-decoration: none;
      }
      a:hover {
        text-decoration: underline;
      }
      .precios {
        display: flex;
        align-items: baseline;
        gap: 0.5rem;
        margin-top: auto;
      }
      .precio {
        font-size: 1.125rem;
        font-weight: 700;
      }
      .antes {
        color: var(--_color-texto-suave);
        text-decoration: line-through;
        font-size: 0.875rem;
      }
      button {
        font: inherit;
        font-weight: 600;
        padding: 0.625rem 1rem;
        border: 0;
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
        cursor: pointer;
      }
      button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      button:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .hidden {
        display: none;
      }
    `,
  ];

  /** Id del producto; viaja en el evento `agregar-al-carrito`. */
  @property({ attribute: 'id-producto' }) idProducto = '';

  @property() nombre = '';

  @property({ type: Number }) precio = 0;

  /** Precio anterior; si es mayor que `precio` se muestra tachado. */
  @property({ type: Number, attribute: 'precio-antes' }) precioAntes?: number;

  @property() moneda = 'MXN';

  @property() imagen = '';

  /** Liga al detalle del producto; cada sitio arma sus propias URLs. */
  @property() href = '';

  @property({ type: Boolean, reflect: true }) agotado = false;

  @property({ attribute: 'texto-boton' }) textoBoton = '';

  override render() {
    const titulo = this.href ? html`<a href=${this.href}>${this.nombre}</a>` : this.nombre;
    const conDescuento = this.precioAntes !== undefined && this.precioAntes > this.precio;
    return html`
      <article>
        <div class="imagen">
          ${this.imagen ? html`<img src=${this.imagen} alt=${this.nombre} loading="lazy" />` : nothing}
          <slot name="etiqueta"></slot>
        </div>
        <div class="cuerpo">
          <h3>${titulo}</h3>
          <div class="precios">
            <span class="precio">${formatearPrecio(this.precio, this.moneda)}</span>
            ${conDescuento
              ? html`<span class="antes">${formatearPrecio(this.precioAntes!, this.moneda)}</span>`
              : nothing}
          </div>
          <button ?disabled=${this.agotado} @click=${this.agregar} class="${this.textoBoton ? '' : 'hidden'}">
            ${this.agotado ? 'Agotado' : this.textoBoton}
          </button>
        </div>
      </article>
    `;
  }

  private agregar() {
    emitir<DetalleAgregar>(this, 'agregar-al-carrito', { id: this.idProducto, cantidad: 1 });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-tarjeta-producto': LrTarjetaProducto;
  }
}
