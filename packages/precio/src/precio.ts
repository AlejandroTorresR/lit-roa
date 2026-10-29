import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { estilosBase, formatearPrecio, tokens } from '@lit-roa/base';

/**
 * Precio con precio anterior tachado, porcentaje de descuento y, opcional,
 * pagos a meses sin intereses.
 */
@customElement('lr-precio')
export class LrPrecio extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-flex;
        flex-direction: column;
        gap: 0.25rem;
        --_tam: 1.125rem;
      }
      :host([tamano='chico']) {
        --_tam: 0.9375rem;
      }
      :host([tamano='grande']) {
        --_tam: 1.75rem;
      }
      .fila {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.25rem 0.5rem;
      }
      .actual {
        font-size: var(--_tam);
        font-weight: 700;
        line-height: 1.1;
        color: var(--lr-precio-color, var(--_color-texto));
        font-variant-numeric: tabular-nums;
      }
      .con-descuento .actual {
        color: var(--lr-precio-color-oferta, var(--lr-precio-color, var(--_color-texto)));
      }
      .desde {
        font-size: max(0.75rem, calc(var(--_tam) * 0.6));
        color: var(--_color-texto-suave);
        font-weight: 500;
      }
      .moneda {
        font-size: calc(var(--_tam) * 0.55);
        font-weight: 600;
        color: var(--_color-texto-suave);
      }
      s {
        font-size: calc(var(--_tam) * 0.7);
        color: var(--_color-texto-suave);
      }
      .descuento {
        padding: 0.0625rem 0.375rem;
        border-radius: 4px;
        background: var(--lr-precio-descuento-fondo, #fee2e2);
        color: var(--lr-precio-descuento-texto, #b91c1c);
        font-size: max(0.75rem, calc(var(--_tam) * 0.55));
        font-weight: 700;
      }
      .meses {
        font-size: 0.8125rem;
        color: var(--lr-color-exito, #15803d);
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

  @property({ type: Number }) precio = 0;

  /** Precio anterior; si es mayor que `precio` se tacha y se calcula el descuento. */
  @property({ type: Number, attribute: 'precio-antes' }) precioAntes?: number;

  @property() moneda = 'MXN';

  @property({ reflect: true }) tamano: 'chico' | 'mediano' | 'grande' = 'mediano';

  /** Antepone "Desde" (para productos con variantes de distinto precio). */
  @property({ type: Boolean }) desde = false;

  /** Oculta el porcentaje de descuento. */
  @property({ type: Boolean, attribute: 'sin-porcentaje' }) sinPorcentaje = false;

  /** Muestra el código de moneda (MXN). */
  @property({ type: Boolean, attribute: 'mostrar-moneda' }) mostrarMoneda = false;

  /** Meses sin intereses: muestra "o 6 MSI de $XX". */
  @property({ type: Number }) meses?: number;

  override render() {
    const p = (n: number) => formatearPrecio(n, this.moneda);
    const conDescuento = this.precioAntes !== undefined && this.precioAntes > this.precio;
    const porcentaje = conDescuento ? Math.round((1 - this.precio / this.precioAntes!) * 100) : 0;
    return html`<span class="fila ${conDescuento ? 'con-descuento' : ''}" part="precio">
        ${this.desde ? html`<span class="desde">Desde</span>` : nothing}
        <span class="actual">${conDescuento ? html`<span class="solo-lectores">Precio de oferta: </span>` : nothing}${p(this.precio)}</span>
        ${this.mostrarMoneda ? html`<span class="moneda">${this.moneda}</span>` : nothing}
        ${conDescuento
          ? html`<s><span class="solo-lectores">Antes: </span>${p(this.precioAntes!)}</s>
              ${this.sinPorcentaje || porcentaje < 1 ? nothing : html`<span class="descuento">-${porcentaje}%</span>`}`
          : nothing}
      </span>
      ${this.meses && this.meses > 1
        ? html`<span class="meses">o ${this.meses} meses sin intereses de ${p(this.precio / this.meses)}</span>`
        : nothing}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-precio': LrPrecio;
  }
}
