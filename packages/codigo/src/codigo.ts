import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emitir, estilosBase, tokens } from '@lit-roa/base';

export interface DetalleCodigoCompleto {
  valor: string;
}

let contador = 0;

/**
 * Campo para un código de un solo uso (por omisión 6 dígitos), como el que
 * llega por correo para entrar a la cuenta. Se ve como una caja por dígito,
 * pero por dentro es un solo `<input>`: pegar el código, el autollenado del
 * celular y borrar funcionan como en cualquier campo.
 *
 * Lanza el evento nativo `input` y `completo` cuando ya están todos los
 * dígitos. Participa en el `<form>` que lo contiene.
 *
 * @fires completo - `detail`: `{ valor }`.
 */
@customElement('lr-codigo')
export class LrCodigo extends LitElement {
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
        display: block;
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
      }
      .caja {
        position: relative;
        display: inline-flex;
        gap: var(--lr-codigo-espacio, 0.5rem);
        max-width: 100%;
      }
      .digito {
        display: grid;
        place-items: center;
        width: var(--lr-codigo-ancho, 3rem);
        height: calc(var(--lr-codigo-ancho, 3rem) * 1.2);
        min-width: 0;
        flex: 0 1 auto;
        border: 1.5px solid var(--lr-campo-borde, #d1d5db);
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--lr-campo-fondo, var(--_color-fondo));
        font-size: 1.5rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        transition: border-color 0.12s, box-shadow 0.12s;
      }
      .caja:focus-within .digito.activo {
        border-color: var(--_color-primario);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--_color-primario) 18%, transparent);
      }
      .caja:focus-within .digito.activo:empty::after {
        content: '';
        width: 2px;
        height: 1.5rem;
        background: var(--_color-primario);
        animation: parpadeo 1s steps(1) infinite;
      }
      @keyframes parpadeo {
        50% {
          opacity: 0;
        }
      }
      .invalida .digito {
        border-color: var(--lr-color-peligro, #dc2626);
      }
      :host([deshabilitado]) .digito {
        background: #f3f4f6;
        opacity: 0.7;
      }
      input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: transparent;
        caret-color: transparent;
        font-size: 16px;
        letter-spacing: 2em;
        cursor: text;
      }
      input::selection {
        background: transparent;
      }
      .ayuda,
      .error {
        margin: 0.5rem 0 0;
        font-size: 0.8125rem;
      }
      .ayuda {
        color: var(--_color-texto-suave);
      }
      .error {
        color: var(--lr-color-peligro, #dc2626);
        font-weight: 500;
      }
    `,
  ];

  @property() etiqueta = '';

  @property() name = '';

  @property() value = '';

  @property({ type: Number }) digitos = 6;

  /** Acepta letras además de números. */
  @property({ type: Boolean }) alfanumerico = false;

  @property() ayuda = '';

  /** Mensaje de error; si tiene texto, las cajas se marcan en rojo. */
  @property() error = '';

  @property({ type: Boolean, reflect: true }) requerido = false;

  @property({ type: Boolean, reflect: true }) deshabilitado = false;

  @state() private enfocado = false;

  @query('input') private control!: HTMLInputElement;

  private internos = this.attachInternals();
  private idCampo = `lr-codigo-${contador++}`;

  get form() {
    return this.internos.form;
  }

  get validity() {
    return this.internos.validity;
  }

  checkValidity() {
    return this.internos.checkValidity();
  }

  /** Borra el código, por ejemplo al pedir uno nuevo. */
  limpiar() {
    this.value = '';
  }

  formResetCallback() {
    this.value = '';
  }

  formDisabledCallback(deshabilitado: boolean) {
    this.deshabilitado = deshabilitado;
  }

  override render() {
    const cajas = Array.from({ length: this.digitos }, (_, i) => this.value[i] ?? '');
    const activo = Math.min(this.value.length, this.digitos - 1);
    const describe = [this.error && `${this.idCampo}-error`, this.ayuda && `${this.idCampo}-ayuda`].filter(Boolean).join(' ');
    return html`
      ${this.etiqueta ? html`<label for=${this.idCampo} part="etiqueta">${this.etiqueta}</label>` : nothing}
      <div class="caja ${this.error ? 'invalida' : ''}" part="caja">
        ${cajas.map(
          (c, i) => html`<span class="digito ${this.enfocado && i === activo ? 'activo' : ''}" aria-hidden="true">${c}</span>`,
        )}
        <input
          id=${this.idCampo}
          .value=${this.value}
          name=${this.name || nothing}
          autocomplete="one-time-code"
          inputmode=${this.alfanumerico ? 'text' : 'numeric'}
          pattern=${this.alfanumerico ? `[A-Za-z0-9]{${this.digitos}}` : `[0-9]{${this.digitos}}`}
          ?required=${this.requerido}
          ?disabled=${this.deshabilitado}
          aria-label=${this.etiqueta ? nothing : `Código de ${this.digitos} dígitos`}
          aria-describedby=${describe || nothing}
          aria-invalid=${this.error ? 'true' : nothing}
          spellcheck="false"
          @input=${this.alEscribir}
          @focus=${() => (this.enfocado = true)}
          @blur=${() => (this.enfocado = false)}
          @click=${this.alFinal}
          @keyup=${this.alFinal}
        />
      </div>
      ${this.error ? html`<p class="error" id="${this.idCampo}-error" role="alert">${this.error}</p>` : nothing}
      ${this.ayuda ? html`<p class="ayuda" id="${this.idCampo}-ayuda">${this.ayuda}</p>` : nothing}
    `;
  }

  protected override updated(cambios: PropertyValues<this>) {
    super.updated(cambios);
    this.internos.setFormValue(this.value);
    if (this.error) this.internos.setValidity({ customError: true }, this.error, this.control);
    else if (this.value.length < this.digitos && (this.requerido || this.value)) {
      const mensaje = `Escribe los ${this.digitos} ${this.alfanumerico ? 'caracteres' : 'dígitos'} del código.`;
      this.internos.setValidity(this.value ? { tooShort: true } : { valueMissing: true }, mensaje, this.control);
    } else this.internos.setValidity({});
  }

  private alEscribir() {
    const limpio = this.control.value.replace(this.alfanumerico ? /[^A-Za-z0-9]/g : /\D/g, '').slice(0, this.digitos);
    const valor = this.alfanumerico ? limpio.toUpperCase() : limpio;
    this.control.value = valor;
    const cambio = valor !== this.value;
    this.value = valor;
    // El evento nativo `input` ya atraviesa el shadow DOM. `completo` sale después de que
    // termina, para que quien escuche `input` en la página ya tenga el último dígito.
    if (cambio && valor.length === this.digitos) {
      setTimeout(() => {
        if (this.value === valor) emitir<DetalleCodigoCompleto>(this, 'completo', { valor });
      });
    }
  }

  /** El cursor siempre queda al final: así las cajas se llenan en orden. */
  private alFinal() {
    const fin = this.control.value.length;
    if (this.control.selectionStart !== fin) this.control.setSelectionRange(fin, fin);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-codigo': LrCodigo;
  }
}
