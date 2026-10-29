import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { estilosBase, iconoEye, iconoEyeOff, tokens } from '@lit-roa/base';

export type TipoCampo = 'text' | 'email' | 'tel' | 'number' | 'password' | 'search' | 'url' | 'textarea';

let contador = 0;

/**
 * Campo de formulario con etiqueta, ayuda y mensaje de error. Participa en
 * el `<form>` que lo contiene como un `<input>` normal (`name`, `value`,
 * validación con `required`, `pattern`, etc.).
 *
 * Lanza los eventos nativos `input` y `change`; lee `campo.value`.
 *
 * @slot inicio - Contenido dentro del campo, a la izquierda (ícono o "$").
 * @slot fin - Contenido dentro del campo, a la derecha.
 */
@customElement('lr-campo')
export class LrCampo extends LitElement {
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
        margin-bottom: 0.375rem;
        font-size: 0.875rem;
        font-weight: 600;
      }
      .requerido {
        color: var(--lr-color-peligro, #dc2626);
      }
      .caja {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-height: 2.75rem;
        padding: 0 0.875rem;
        border: 1.5px solid var(--lr-campo-borde, #d1d5db);
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--lr-campo-fondo, var(--_color-fondo));
        transition: border-color 0.15s, box-shadow 0.15s;
      }
      .caja:focus-within {
        border-color: var(--_color-primario);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--_color-primario) 18%, transparent);
      }
      .caja.invalida {
        border-color: var(--lr-color-peligro, #dc2626);
      }
      :host([deshabilitado]) .caja {
        background: #f3f4f6;
        opacity: 0.7;
      }
      input,
      textarea {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 1rem;
        padding: 0.625rem 0;
      }
      textarea {
        resize: vertical;
        min-height: 5.5rem;
      }
      .caja:has(textarea) {
        align-items: stretch;
      }
      ::placeholder {
        color: #9ca3af;
      }
      ::slotted([slot='inicio']),
      ::slotted([slot='fin']) {
        color: var(--_color-texto-suave);
      }
      .ver {
        all: unset;
        display: grid;
        place-items: center;
        color: var(--_color-texto-suave);
        font-size: 1.25rem;
        cursor: pointer;
        border-radius: 4px;
      }
      .ver:focus-visible {
        outline: 2px solid var(--_color-primario);
      }
      .ayuda,
      .error {
        margin: 0.375rem 0 0;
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

  @property() tipo: TipoCampo = 'text';

  @property() name = '';

  @property() value = '';

  @property() placeholder = '';

  /** Texto de ayuda debajo del campo. */
  @property() ayuda = '';

  /** Mensaje de error; si tiene texto, el campo se marca como inválido. */
  @property() error = '';

  @property({ type: Boolean, reflect: true }) requerido = false;

  @property({ type: Boolean, reflect: true }) deshabilitado = false;

  @property({ type: Boolean, attribute: 'solo-lectura' }) soloLectura = false;

  @property() autocomplete = '';

  @property() inputmode = '';

  @property() pattern = '';

  @property({ type: Number }) minlength?: number;

  @property({ type: Number }) maxlength?: number;

  @property() min = '';

  @property() max = '';

  @property() step = '';

  @property({ type: Number }) filas = 4;

  /**
   * Muestra el mensaje de validación del navegador al salir del campo
   * (si no hay `error` propio). Por omisión sí.
   */
  @property({ type: Boolean, attribute: 'sin-validacion-visible' }) sinValidacionVisible = false;

  @state() private verClave = false;
  @state() private mensajeNativo = '';

  @query('input, textarea') private control!: HTMLInputElement | HTMLTextAreaElement;

  private internos = this.attachInternals();
  private idCampo = `lr-campo-${contador++}`;
  private valorInicial = '';

  get form() {
    return this.internos.form;
  }

  get validity() {
    return this.internos.validity;
  }

  get validationMessage() {
    return this.internos.validationMessage;
  }

  checkValidity() {
    return this.internos.checkValidity();
  }

  /** Como `checkValidity()`, pero además muestra el mensaje debajo del campo. */
  reportValidity() {
    this.mensajeNativo = this.control?.validationMessage ?? '';
    return this.internos.checkValidity();
  }

  constructor() {
    super();
    // Al enviar un formulario inválido, mostrar el mensaje debajo del campo.
    this.addEventListener('invalid', () => {
      if (!this.sinValidacionVisible) this.mensajeNativo = this.control?.validationMessage ?? '';
    });
  }

  override connectedCallback() {
    super.connectedCallback();
    this.valorInicial = this.value;
  }

  formResetCallback() {
    this.value = this.valorInicial;
    this.mensajeNativo = '';
  }

  formDisabledCallback(deshabilitado: boolean) {
    this.deshabilitado = deshabilitado;
  }

  override render() {
    const mensaje = this.error || (this.sinValidacionVisible ? '' : this.mensajeNativo);
    const describe = [mensaje && `${this.idCampo}-error`, this.ayuda && `${this.idCampo}-ayuda`].filter(Boolean).join(' ');
    const comunes = {
      id: this.idCampo,
      describe: describe || nothing,
      invalido: mensaje ? 'true' : nothing,
    };
    const control =
      this.tipo === 'textarea'
        ? html`<textarea
            id=${comunes.id}
            .value=${this.value}
            name=${this.name || nothing}
            placeholder=${this.placeholder || nothing}
            rows=${this.filas}
            ?required=${this.requerido}
            ?disabled=${this.deshabilitado}
            ?readonly=${this.soloLectura}
            minlength=${this.minlength ?? nothing}
            maxlength=${this.maxlength ?? nothing}
            aria-describedby=${comunes.describe}
            aria-invalid=${comunes.invalido}
            @input=${this.alEscribir}
            @change=${this.alCambiar}
            @blur=${this.alSalir}
          ></textarea>`
        : html`<input
            id=${comunes.id}
            type=${this.tipo === 'password' && this.verClave ? 'text' : this.tipo}
            .value=${this.value}
            name=${this.name || nothing}
            placeholder=${this.placeholder || nothing}
            autocomplete=${this.autocomplete || nothing}
            inputmode=${this.inputmode || nothing}
            pattern=${this.pattern || nothing}
            min=${this.min || nothing}
            max=${this.max || nothing}
            step=${this.step || nothing}
            minlength=${this.minlength ?? nothing}
            maxlength=${this.maxlength ?? nothing}
            ?required=${this.requerido}
            ?disabled=${this.deshabilitado}
            ?readonly=${this.soloLectura}
            aria-describedby=${comunes.describe}
            aria-invalid=${comunes.invalido}
            @input=${this.alEscribir}
            @change=${this.alCambiar}
            @blur=${this.alSalir}
          />`;

    return html`
      ${this.etiqueta
        ? html`<label for=${this.idCampo} part="etiqueta"
            >${this.etiqueta}${this.requerido ? html` <span class="requerido" aria-hidden="true">*</span>` : nothing}</label
          >`
        : nothing}
      <div class="caja ${mensaje ? 'invalida' : ''}" part="caja">
        <slot name="inicio"></slot>
        ${control}
        ${this.tipo === 'password'
          ? html`<button
              class="ver"
              type="button"
              aria-label=${this.verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              aria-pressed=${this.verClave}
              @click=${() => (this.verClave = !this.verClave)}
            >
              ${this.verClave ? iconoEyeOff : iconoEye}
            </button>`
          : nothing}
        <slot name="fin"></slot>
      </div>
      ${mensaje ? html`<p class="error" id="${this.idCampo}-error" role="alert">${mensaje}</p>` : nothing}
      ${this.ayuda ? html`<p class="ayuda" id="${this.idCampo}-ayuda">${this.ayuda}</p>` : nothing}
    `;
  }

  protected override updated(cambios: PropertyValues<this>) {
    super.updated(cambios);
    this.sincronizar();
  }

  private sincronizar() {
    if (!this.control) return;
    this.internos.setFormValue(this.value);
    if (this.error) {
      this.internos.setValidity({ customError: true }, this.error, this.control);
    } else if (!this.control.validity.valid) {
      this.internos.setValidity(this.control.validity, this.control.validationMessage, this.control);
    } else {
      this.internos.setValidity({});
    }
  }

  private alEscribir() {
    this.value = this.control.value;
    if (this.mensajeNativo && this.control.validity.valid) this.mensajeNativo = '';
    // El evento nativo `input` ya atraviesa el shadow DOM.
  }

  private alCambiar() {
    this.value = this.control.value;
    // `change` no atraviesa el shadow DOM: lo relanzamos desde el elemento.
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private alSalir() {
    if (this.control.value || this.mensajeNativo) this.mensajeNativo = this.control.validationMessage;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-campo': LrCampo;
  }
}
