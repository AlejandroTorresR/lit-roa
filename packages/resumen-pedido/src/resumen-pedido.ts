import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, formatearPrecio, iconoTag, iconoX, tokens } from '@lit-roa/base';

export interface DetalleCupon {
  codigo: string;
}

export interface CargoExtra {
  concepto: string;
  monto: number;
}

/**
 * Resumen de pedido: subtotal, envío, descuento, cargos extra y total, con
 * un campo opcional para cupones. No calcula precios por su cuenta salvo el
 * total si no se lo das: el sitio (o la API) manda los montos.
 *
 * @fires aplicar-cupon - `detail`: `{ codigo }`. Mientras validas, pon `cupon-cargando`.
 * @fires quitar-cupon - `detail`: `{ codigo }`.
 * @slot - Arriba de los montos (ej. líneas del carrito en modo solo lectura).
 * @slot acciones - Debajo del total (ej. botón "Pagar").
 * @slot nota - Texto pequeño al final (ej. "Impuestos incluidos").
 */
@customElement('lr-resumen-pedido')
export class LrResumenPedido extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      .resumen {
        padding: var(--lr-resumen-relleno, 1.25rem);
        border: 1px solid var(--_color-borde);
        border-radius: var(--_radio);
        background: var(--lr-resumen-fondo, var(--_color-fondo));
      }
      :host([sin-borde]) .resumen {
        padding: 0;
        border: 0;
        background: transparent;
      }
      h2 {
        margin: 0 0 1rem;
        font-size: 1.125rem;
      }
      dl {
        display: grid;
        grid-template-columns: 1fr auto;
        row-gap: 0.625rem;
        margin: 0;
        font-size: 0.9375rem;
      }
      dt {
        color: var(--_color-texto-suave);
      }
      dd {
        margin: 0;
        padding-left: 1rem;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .descuento {
        color: var(--lr-color-exito, #15803d);
      }
      .gratis {
        color: var(--lr-color-exito, #15803d);
        font-weight: 600;
      }
      .pendiente {
        color: var(--_color-texto-suave);
        font-size: 0.8125rem;
      }
      .total {
        padding-top: 0.875rem;
        border-top: 1px solid var(--_color-borde);
        font-size: 1.125rem;
        font-weight: 700;
        color: var(--_color-texto);
      }
      .moneda {
        color: var(--_color-texto-suave);
        font-size: 0.75rem;
        font-weight: 500;
        margin-right: 0.25rem;
      }
      form {
        display: flex;
        gap: 0.5rem;
        margin: 1rem 0;
      }
      input {
        flex: 1;
        min-width: 0;
        height: 2.5rem;
        padding: 0 0.75rem;
        border: 1.5px solid #d1d5db;
        border-radius: calc(var(--_radio) / 1.5);
        font: inherit;
        text-transform: uppercase;
      }
      input:focus {
        outline: 0;
        border-color: var(--_color-primario);
      }
      input[aria-invalid='true'] {
        border-color: var(--lr-color-peligro, #dc2626);
      }
      form button {
        all: unset;
        padding: 0 1rem;
        border-radius: calc(var(--_radio) / 1.5);
        border: 1.5px solid var(--_color-primario);
        color: var(--_color-primario);
        font-weight: 600;
        cursor: pointer;
      }
      form button:disabled {
        opacity: 0.5;
        cursor: wait;
      }
      form button:focus-visible,
      .chip button:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .error-cupon {
        margin: -0.5rem 0 1rem;
        color: var(--lr-color-peligro, #dc2626);
        font-size: 0.8125rem;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        margin: 1rem 0;
        padding: 0.25rem 0.375rem 0.25rem 0.625rem;
        border-radius: 999px;
        background: #dcfce7;
        color: #166534;
        font-size: 0.8125rem;
        font-weight: 700;
      }
      .chip button {
        all: unset;
        display: grid;
        place-items: center;
        width: 1.25rem;
        height: 1.25rem;
        border-radius: 999px;
        cursor: pointer;
      }
      .chip button:hover {
        background: rgb(0 0 0 / 0.08);
      }
      .acciones {
        display: grid;
        gap: 0.5rem;
        margin-top: 1.25rem;
      }
      .acciones[hidden] {
        display: none;
      }
      ::slotted([slot='nota']) {
        display: block;
        margin-top: 0.75rem;
        color: var(--_color-texto-suave);
        font-size: 0.75rem;
        text-align: center;
      }
    `,
  ];

  @property() titulo = 'Resumen del pedido';

  @property({ type: Number }) subtotal = 0;

  /** Costo de envío. `0` = "Gratis"; sin valor = "Se calcula en el siguiente paso". */
  @property({ type: Number }) envio?: number;

  /** Descuento como número positivo; se muestra restando. */
  @property({ type: Number }) descuento = 0;

  /** Cargos extra (ej. impuestos, propina). Como atributo, en JSON. */
  @property({ type: Array }) cargos: CargoExtra[] = [];

  /** Total. Si no se indica: subtotal + envío + cargos − descuento. */
  @property({ type: Number }) total?: number;

  @property() moneda = 'MXN';

  /** Muestra el código de moneda junto al total. */
  @property({ type: Boolean, attribute: 'mostrar-moneda' }) mostrarMoneda = false;

  /** Muestra el campo de cupón. */
  @property({ type: Boolean, attribute: 'con-cupon' }) conCupon = false;

  /** Código ya aplicado: se muestra como etiqueta con botón para quitarlo. */
  @property({ attribute: 'cupon-aplicado' }) cuponAplicado = '';

  @property({ attribute: 'error-cupon' }) errorCupon = '';

  @property({ type: Boolean, attribute: 'cupon-cargando' }) cuponCargando = false;

  @property({ type: Number, attribute: 'piezas' }) piezas?: number;

  @state() private codigo = '';
  @state() private conAcciones = false;

  override render() {
    const extra = this.cargos.reduce((s, c) => s + c.monto, 0);
    const total = this.total ?? this.subtotal + (this.envio ?? 0) + extra - this.descuento;
    const p = (n: number) => formatearPrecio(n, this.moneda);
    const etiquetaSubtotal = this.piezas !== undefined ? `Subtotal (${this.piezas} ${this.piezas === 1 ? 'producto' : 'productos'})` : 'Subtotal';

    return html`<section class="resumen" part="resumen" aria-label=${this.titulo}>
      ${this.titulo ? html`<h2>${this.titulo}</h2>` : nothing}
      <slot></slot>
      ${this.conCupon ? this.renderCupon() : nothing}
      <dl>
        <dt>${etiquetaSubtotal}</dt>
        <dd>${p(this.subtotal)}</dd>
        ${this.descuento
          ? html`<dt>Descuento${this.cuponAplicado ? ` (${this.cuponAplicado})` : ''}</dt>
              <dd class="descuento">−${p(this.descuento)}</dd>`
          : nothing}
        <dt>Envío</dt>
        <dd>
          ${this.envio === undefined
            ? html`<span class="pendiente">Se calcula en el siguiente paso</span>`
            : this.envio === 0
              ? html`<span class="gratis">Gratis</span>`
              : p(this.envio)}
        </dd>
        ${this.cargos.map((c) => html`<dt>${c.concepto}</dt><dd>${p(c.monto)}</dd>`)}
        <dt class="total">Total</dt>
        <dd class="total">${this.mostrarMoneda ? html`<span class="moneda">${this.moneda}</span>` : nothing}${p(total)}</dd>
      </dl>
      <div class="acciones" ?hidden=${!this.conAcciones}>
        <slot
          name="acciones"
          @slotchange=${(e: Event) => (this.conAcciones = (e.target as HTMLSlotElement).assignedNodes().length > 0)}
        ></slot>
      </div>
      <slot name="nota"></slot>
    </section>`;
  }

  private renderCupon() {
    if (this.cuponAplicado) {
      return html`<span class="chip">${iconoTag} ${this.cuponAplicado}
        <button aria-label="Quitar cupón ${this.cuponAplicado}" @click=${this.quitarCupon}>${iconoX}</button></span
      >`;
    }
    return html`<form @submit=${this.aplicarCupon}>
        <input
          aria-label="Código de descuento"
          placeholder="Código de descuento"
          autocomplete="off"
          .value=${this.codigo}
          aria-invalid=${this.errorCupon ? 'true' : 'false'}
          aria-describedby=${this.errorCupon ? 'error-cupon' : nothing}
          @input=${(e: Event) => (this.codigo = (e.target as HTMLInputElement).value)}
        />
        <button ?disabled=${this.cuponCargando || !this.codigo.trim()}>${this.cuponCargando ? 'Aplicando…' : 'Aplicar'}</button>
      </form>
      ${this.errorCupon ? html`<p class="error-cupon" id="error-cupon" role="alert">${this.errorCupon}</p>` : nothing}`;
  }

  private aplicarCupon(evento: Event) {
    evento.preventDefault();
    const codigo = this.codigo.trim().toUpperCase();
    if (!codigo || this.cuponCargando) return;
    emitir<DetalleCupon>(this, 'aplicar-cupon', { codigo });
  }

  private quitarCupon() {
    const codigo = this.cuponAplicado;
    this.codigo = '';
    emitir<DetalleCupon>(this, 'quitar-cupon', { codigo });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-resumen-pedido': LrResumenPedido;
  }
}
