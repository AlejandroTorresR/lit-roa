import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { estilosBase, tokens } from '@lit-roa/base';

/**
 * Grilla responsive para tarjetas de producto (o cualquier tarjeta). Ajusta
 * las columnas al ancho disponible. Con `cargando` muestra tarjetas
 * "esqueleto" animadas mientras llegan los datos.
 *
 * @slot - Las tarjetas (ej. `<lr-tarjeta-producto>`).
 * @slot vacio - Se muestra cuando no hay tarjetas y no está cargando.
 */
@customElement('lr-grilla-productos')
export class LrGrillaProductos extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      .grilla {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(var(--_min), 100%), 1fr));
        gap: var(--lr-grilla-espacio, 1rem);
        --_min: var(--lr-grilla-ancho-minimo, 220px);
      }
      :host([columnas]) .grilla {
        grid-template-columns: repeat(var(--_cols), minmax(0, 1fr));
      }
      @media (max-width: 1024px) {
        :host([columnas]) .grilla {
          grid-template-columns: repeat(min(var(--_cols), 3), minmax(0, 1fr));
        }
      }
      @media (max-width: 768px) {
        :host([columnas]) .grilla {
          grid-template-columns: repeat(min(var(--_cols), var(--lr-grilla-columnas-celular, 2)), minmax(0, 1fr));
        }
      }
      .esqueleto {
        border: 1px solid var(--_color-borde);
        border-radius: var(--_radio);
        background: var(--_color-fondo);
        overflow: hidden;
      }
      .esqueleto .img,
      .esqueleto .linea {
        background: linear-gradient(90deg, #eef0f3 0%, #f7f8fa 40%, #eef0f3 80%) 0 0 / 300% 100%;
        animation: brillo 1.4s ease-in-out infinite;
      }
      .esqueleto .img {
        aspect-ratio: 1;
      }
      .esqueleto .cuerpo {
        display: grid;
        gap: 0.625rem;
        padding: var(--_espacio);
      }
      .esqueleto .linea {
        height: 0.875rem;
        border-radius: 4px;
      }
      .linea.corta {
        width: 40%;
      }
      .linea.media {
        width: 70%;
      }
      .linea.boton {
        height: 2.5rem;
        margin-top: 0.375rem;
        border-radius: 8px;
      }
      @keyframes brillo {
        from {
          background-position: 100% 0;
        }
        to {
          background-position: 0 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .esqueleto .img,
        .esqueleto .linea {
          animation: none;
        }
      }
      .vacio[hidden] {
        display: none;
      }
      .vacio {
        padding: 3rem 1rem;
        text-align: center;
        color: var(--_color-texto-suave);
      }
      .solo-lectores {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }
    `,
  ];

  /** Muestra esqueletos en lugar de las tarjetas. */
  @property({ type: Boolean, reflect: true }) cargando = false;

  /** Cuántos esqueletos mostrar mientras carga. */
  @property({ type: Number }) esqueletos = 8;

  /**
   * Columnas fijas en escritorio (bajan a 3 en tablet y 2 en celular). Sin
   * este atributo las columnas salen del ancho mínimo `--lr-grilla-ancho-minimo`.
   */
  @property({ type: Number, reflect: true }) columnas?: number;

  /** Esqueleto con botón (como `lr-tarjeta-producto` con botón). */
  @property({ type: Boolean, attribute: 'esqueleto-con-boton' }) esqueletoConBoton = false;

  @property({ attribute: 'texto-vacio' }) textoVacio = 'No encontramos productos.';

  @property({ attribute: 'texto-cargando' }) textoCargando = 'Cargando productos…';

  @state() private conHijos = true;

  override render() {
    return html`
      <div class="grilla" part="grilla" style=${this.columnas ? `--_cols: ${this.columnas}` : nothing} aria-busy=${this.cargando}>
        ${this.cargando
          ? Array.from({ length: this.esqueletos }, () => this.renderEsqueleto())
          : html`<slot @slotchange=${this.revisar}></slot>`}
      </div>
      ${this.cargando ? html`<span class="solo-lectores" role="status">${this.textoCargando}</span>` : nothing}
      <div class="vacio" ?hidden=${this.cargando || this.conHijos}>
        <slot name="vacio">${this.textoVacio}</slot>
      </div>
    `;
  }

  private renderEsqueleto() {
    return html`<div class="esqueleto" aria-hidden="true">
      <div class="img"></div>
      <div class="cuerpo">
        <div class="linea media"></div>
        <div class="linea corta"></div>
        ${this.esqueletoConBoton ? html`<div class="linea boton"></div>` : nothing}
      </div>
    </div>`;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.revisar();
  }

  private revisar() {
    this.conHijos = [...this.children].some((hijo) => !hijo.hasAttribute('slot'));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-grilla-productos': LrGrillaProductos;
  }
}
