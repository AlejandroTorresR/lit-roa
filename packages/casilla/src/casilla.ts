import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { estilosBase, iconoCheck, tokens } from '@lit-roa/base';

let contador = 0;

/**
 * Casilla de verificación (checkbox) o interruptor, con el texto en el slot
 * para poder meter ligas ("Acepto el <a>aviso de privacidad</a>"). Nace sin
 * marcar a menos que pongas `marcada`. Participa en el `<form>` que la
 * contiene: manda `value` (por omisión "on") solo si está marcada.
 *
 * Lanza el evento nativo `change`; lee `casilla.marcada`.
 *
 * @slot - Texto de la casilla.
 * @slot ayuda - Texto más suave debajo.
 */
@customElement('lr-casilla')
export class LrCasilla extends LitElement {
  static formAssociated = true;

  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      label {
        display: flex;
        align-items: flex-start;
        gap: 0.625rem;
        cursor: pointer;
        font-size: 0.9375rem;
        line-height: 1.4;
      }
      :host([deshabilitado]) label {
        cursor: not-allowed;
        opacity: 0.55;
      }
      input {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
        margin: 0;
      }
      .caja {
        flex: none;
        display: grid;
        place-items: center;
        width: 1.25rem;
        height: 1.25rem;
        margin-top: 0.0625rem;
        border: 1.5px solid #9ca3af;
        border-radius: 0.3rem;
        background: var(--_color-fondo);
        color: transparent;
        font-size: 0.875rem;
        transition: background 0.12s, border-color 0.12s;
      }
      input:checked + .caja {
        border-color: var(--_color-primario);
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
      }
      input:focus-visible + .caja,
      input:focus-visible + .interruptor {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .invalida .caja,
      .invalida .interruptor {
        border-color: var(--lr-color-peligro, #dc2626);
      }
      .interruptor {
        flex: none;
        position: relative;
        width: 2.5rem;
        height: 1.375rem;
        border-radius: 999px;
        border: 1.5px solid transparent;
        background: #d1d5db;
        transition: background 0.15s;
      }
      .interruptor::after {
        content: '';
        position: absolute;
        top: 0.125rem;
        left: 0.125rem;
        width: 0.875rem;
        height: 0.875rem;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
        transition: transform 0.15s;
      }
      input:checked + .interruptor {
        background: var(--_color-primario);
      }
      input:checked + .interruptor::after {
        transform: translateX(1.125rem);
      }
      .textos {
        display: grid;
        gap: 0.125rem;
      }
      ::slotted(a) {
        color: var(--_color-primario);
      }
      ::slotted([slot='ayuda']) {
        font-size: 0.8125rem;
        color: var(--_color-texto-suave);
      }
      .error {
        margin: 0.375rem 0 0 1.875rem;
        font-size: 0.8125rem;
        color: var(--lr-color-peligro, #dc2626);
        font-weight: 500;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) marcada = false;

  @property() name = '';

  @property() value = 'on';

  /** Se ve como interruptor (switch) en lugar de casilla. */
  @property({ type: Boolean }) interruptor = false;

  @property() error = '';

  /** Obliga a marcarla para enviar el formulario (por ejemplo, aceptar términos). */
  @property({ type: Boolean, reflect: true }) requerido = false;

  @property({ type: Boolean, reflect: true }) deshabilitado = false;

  @query('input') private control!: HTMLInputElement;

  private internos = this.attachInternals();
  private idCasilla = `lr-casilla-${contador++}`;
  private marcadaInicial = false;

  get form() {
    return this.internos.form;
  }

  get validity() {
    return this.internos.validity;
  }

  checkValidity() {
    return this.internos.checkValidity();
  }

  override connectedCallback() {
    super.connectedCallback();
    this.marcadaInicial = this.marcada;
  }

  formResetCallback() {
    this.marcada = this.marcadaInicial;
  }

  formDisabledCallback(deshabilitado: boolean) {
    this.deshabilitado = deshabilitado;
  }

  override render() {
    return html`<label part="casilla" class=${this.error ? 'invalida' : ''}>
        <input
          id=${this.idCasilla}
          type="checkbox"
          role=${this.interruptor ? 'switch' : nothing}
          .checked=${this.marcada}
          ?required=${this.requerido}
          ?disabled=${this.deshabilitado}
          aria-invalid=${this.error ? 'true' : nothing}
          aria-describedby=${this.error ? `${this.idCasilla}-error` : nothing}
          @change=${this.alCambiar}
        />
        ${this.interruptor ? html`<span class="interruptor"></span>` : html`<span class="caja">${iconoCheck}</span>`}
        <span class="textos"><span><slot></slot></span><slot name="ayuda"></slot></span>
      </label>
      ${this.error ? html`<p class="error" id="${this.idCasilla}-error" role="alert">${this.error}</p>` : nothing}`;
  }

  protected override updated(cambios: PropertyValues<this>) {
    super.updated(cambios);
    this.internos.setFormValue(this.marcada ? this.value : null);
    if (this.error) this.internos.setValidity({ customError: true }, this.error, this.control);
    else if (this.requerido && !this.marcada) {
      this.internos.setValidity({ valueMissing: true }, this.control.validationMessage || 'Marca esta casilla.', this.control);
    } else this.internos.setValidity({});
  }

  private alCambiar() {
    this.marcada = this.control.checked;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-casilla': LrCasilla;
  }
}
