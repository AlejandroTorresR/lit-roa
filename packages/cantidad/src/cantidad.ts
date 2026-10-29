import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, iconoMinus, iconoPlus, tokens } from '@lit-roa/base';

export interface DetalleCambioCantidad {
  valor: number;
}

/**
 * Selector de cantidad con botones − y +. También se puede escribir el
 * número. Participa en formularios con `name`.
 *
 * @fires cambio - Cuando cambia la cantidad. `detail`: `{ valor }`.
 */
@customElement('lr-cantidad')
export class LrCantidad extends LitElement {
  static formAssociated = true;

  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-flex;
        --_alto: 2.5rem;
      }
      :host([tamano='chico']) {
        --_alto: 2rem;
      }
      .caja {
        display: inline-flex;
        align-items: stretch;
        height: var(--_alto);
        border: 1.5px solid var(--lr-cantidad-borde, #d1d5db);
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-fondo);
        overflow: hidden;
      }
      .caja:focus-within {
        border-color: var(--_color-primario);
      }
      button {
        all: unset;
        display: grid;
        place-items: center;
        width: var(--_alto);
        font-size: 1rem;
        color: var(--_color-texto);
        cursor: pointer;
      }
      button:hover:not(:disabled) {
        background: #f3f4f6;
      }
      button:disabled {
        color: #d1d5db;
        cursor: not-allowed;
      }
      button:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: -2px;
      }
      input {
        width: 2.75rem;
        border: 0;
        outline: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        font-weight: 600;
        text-align: center;
        -moz-appearance: textfield;
      }
      input::-webkit-inner-spin-button,
      input::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      :host([deshabilitado]) .caja {
        opacity: 0.55;
      }
    `,
  ];

  @property({ type: Number }) valor = 1;

  @property({ type: Number }) min = 1;

  /** Máximo (por ejemplo, las existencias). Sin límite si no se indica. */
  @property({ type: Number }) max?: number;

  @property({ type: Number }) paso = 1;

  @property() name = '';

  @property({ type: Boolean, reflect: true }) deshabilitado = false;

  @property({ reflect: true }) tamano: 'chico' | 'mediano' = 'mediano';

  /** Texto accesible del campo. */
  @property() etiqueta = 'Cantidad';

  private internos = this.attachInternals();

  override render() {
    const enMinimo = this.valor <= this.min;
    const enMaximo = this.max !== undefined && this.valor >= this.max;
    return html`<div class="caja" role="group" aria-label=${this.etiqueta}>
      <button
        type="button"
        aria-label="Quitar uno"
        ?disabled=${this.deshabilitado || enMinimo}
        @click=${() => this.fijar(this.valor - this.paso)}
      >
        ${iconoMinus}
      </button>
      <input
        type="number"
        inputmode="numeric"
        aria-label=${this.etiqueta}
        .value=${String(this.valor)}
        min=${this.min}
        max=${this.max ?? ''}
        step=${this.paso}
        ?disabled=${this.deshabilitado}
        @change=${this.alEscribir}
        @keydown=${this.alTeclear}
      />
      <button
        type="button"
        aria-label="Agregar uno"
        ?disabled=${this.deshabilitado || enMaximo}
        @click=${() => this.fijar(this.valor + this.paso)}
      >
        ${iconoPlus}
      </button>
    </div>`;
  }

  protected override updated() {
    this.internos.setFormValue(String(this.valor));
  }

  private limitar(n: number) {
    if (Number.isNaN(n)) return this.min;
    const conMax = this.max !== undefined ? Math.min(this.max, n) : n;
    return Math.max(this.min, Math.round(conMax));
  }

  private fijar(n: number) {
    const valor = this.limitar(n);
    if (valor === this.valor) {
      this.requestUpdate(); // regresa el input al valor válido
      return;
    }
    this.valor = valor;
    emitir<DetalleCambioCantidad>(this, 'cambio', { valor });
  }

  private alEscribir(evento: Event) {
    const input = evento.target as HTMLInputElement;
    this.fijar(Number(input.value));
    input.value = String(this.valor);
  }

  private alTeclear(evento: KeyboardEvent) {
    if (evento.key === 'ArrowUp' || evento.key === 'ArrowDown') {
      evento.preventDefault();
      this.fijar(this.valor + (evento.key === 'ArrowUp' ? this.paso : -this.paso));
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-cantidad': LrCantidad;
  }
}
