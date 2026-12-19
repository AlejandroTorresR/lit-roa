import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, formatearPrecio, tokens } from '@lit-roa/base';

export interface DetalleAgregar {
  id: string;
  cantidad: number;
}

/**
 * Tarjeta de producto, servicio o evento. Con `href`, toda la tarjeta es una liga
 * y se levanta un poco al pasar el mouse; el botón (si hay) sigue siendo independiente.
 *
 * @fires agregar-al-carrito - Al tocar el botón. `detail`: `{ id, cantidad }`.
 * @slot etiqueta - Contenido sobre la imagen, por ejemplo "Nuevo" u "Oferta". Acepta varias.
 * @cssprop --lr-tarjeta-proporcion - Proporción de la imagen (por omisión `1`; servicios usan `4 / 3`).
 * @cssprop --lr-tarjeta-ajuste - Cómo llena la foto su espacio: `cover` (recorta, por omisión) o `contain` (completa).
 * @cssprop --lr-tarjeta-fondo-imagen - Fondo detrás de la foto (por omisión el color de borde).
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
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;
        background: var(--_color-fondo);
        border: 1px solid var(--_color-borde);
        border-radius: var(--_radio);
        box-shadow: var(--_sombra);
        overflow: hidden;
        transition:
          box-shadow 0.15s,
          transform 0.15s;
      }
      /* Con liga, toda la tarjeta es clickeable y se levanta un poco al pasar el mouse. */
      article.con-liga:hover {
        box-shadow: 0 8px 24px rgb(0 0 0 / 0.08);
        transform: translateY(-2px);
      }
      article:has(a:focus-visible) {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      @media (prefers-reduced-motion: reduce) {
        article {
          transition: none;
        }
        article.con-liga:hover {
          transform: none;
        }
      }
      .imagen {
        position: relative;
        aspect-ratio: var(--lr-tarjeta-proporcion, 1);
        /* Sin esto, una foto más alta que la proporción estira la tarjeta. */
        overflow: hidden;
        background: var(--lr-tarjeta-fondo-imagen, var(--_color-borde));
      }
      .imagen img {
        width: 100%;
        height: 100%;
        object-fit: var(--lr-tarjeta-ajuste, cover);
        display: block;
      }
      .etiquetas {
        position: absolute;
        top: 0.5rem;
        left: 0.5rem;
        display: flex;
        flex-wrap: wrap;
        gap: 0.375rem;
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
        outline: none;
      }
      /* La liga del nombre se estira para cubrir toda la tarjeta. */
      a::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 1;
      }
      .detalle {
        margin: -0.25rem 0 0;
        color: var(--_color-texto-suave);
        font-size: 0.875rem;
      }
      .detalle::first-letter {
        text-transform: uppercase;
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
        position: relative;
        z-index: 2;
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

  /** Texto en lugar del precio formateado, por ejemplo "Gratis". */
  @property({ attribute: 'precio-texto' }) precioTexto = '';

  /** Línea bajo el nombre: fecha de un evento, duración de un servicio… */
  @property() detalle = '';

  @property() moneda = 'MXN';

  @property() imagen = '';

  /** Liga al detalle del producto; cada sitio arma sus propias URLs. */
  @property() href = '';

  @property({ type: Boolean, reflect: true }) agotado = false;

  @property({ attribute: 'texto-boton' }) textoBoton = '';

  override render() {
    const titulo = this.href ? html`<a href=${this.href}>${this.nombre}</a>` : this.nombre;
    const conDescuento =
      !this.precioTexto && this.precioAntes !== undefined && this.precioAntes > this.precio;
    return html`
      <article class=${this.href ? 'con-liga' : ''}>
        <div class="imagen">
          ${this.imagen ? html`<img src=${this.imagen} alt=${this.nombre} loading="lazy" />` : nothing}
          <div class="etiquetas"><slot name="etiqueta"></slot></div>
        </div>
        <div class="cuerpo">
          <h3>${titulo}</h3>
          ${this.detalle ? html`<p class="detalle">${this.detalle}</p>` : nothing}
          <div class="precios">
            <span class="precio">${this.precioTexto || formatearPrecio(this.precio, this.moneda)}</span>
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
