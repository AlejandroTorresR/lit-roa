import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { estilosBase, iconoChevronDown, tokens } from '@lit-roa/base';

export interface OpcionSelector {
  valor: string;
  /** Texto visible (por omisión `valor`). */
  etiqueta?: string;
  deshabilitada?: boolean;
  /** Agrupa las opciones con el mismo `grupo` bajo ese título. */
  grupo?: string;
}

let contador = 0;

/**
 * Lista desplegable (`<select>` nativo) con etiqueta, ayuda y mensaje de
 * error, con el mismo aspecto que `lr-campo`. Participa en el `<form>` que
 * lo contiene (`name`, `value`, `requerido`).
 *
 * Lanza los eventos nativos `input` y `change`; lee `selector.value`.
 */
@customElement('lr-selector')
export class LrSelector extends LitElement {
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
        position: relative;
        display: flex;
        align-items: center;
      }
      select {
        appearance: none;
        width: 100%;
        min-height: 2.75rem;
        padding: 0.625rem 2.5rem 0.625rem 0.875rem;
        border: 1.5px solid var(--lr-campo-borde, #d1d5db);
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--lr-campo-fondo, var(--_color-fondo));
        color: inherit;
        font: inherit;
        font-size: 1rem;
        cursor: pointer;
        transition: border-color 0.15s, box-shadow 0.15s;
      }
      select:focus {
        outline: 0;
        border-color: var(--_color-primario);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--_color-primario) 18%, transparent);
      }
      select.vacio {
        color: #9ca3af;
      }
      select.invalido {
        border-color: var(--lr-color-peligro, #dc2626);
      }
      select:disabled {
        background: #f3f4f6;
        opacity: 0.7;
        cursor: not-allowed;
      }
      option {
        color: var(--_color-texto);
      }
      .flecha {
        position: absolute;
        right: 0.875rem;
        display: grid;
        font-size: 1.125rem;
        color: var(--_color-texto-suave);
        pointer-events: none;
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

  @property() name = '';

  @property() value = '';

  /** Opciones. Como atributo, en JSON. */
  @property({ type: Array }) opciones: OpcionSelector[] = [];

  /** Texto de la primera opción vacía ("Elige una sucursal"). Sin texto no se muestra. */
  @property() placeholder = '';

  @property() ayuda = '';

  /** Mensaje de error; si tiene texto, el selector se marca como inválido. */
  @property() error = '';

  @property({ type: Boolean, reflect: true }) requerido = false;

  @property({ type: Boolean, reflect: true }) deshabilitado = false;

  @property() autocomplete = '';

  @state() private mensajeNativo = '';

  @query('select') private control!: HTMLSelectElement;

  private internos = this.attachInternals();
  private idCampo = `lr-selector-${contador++}`;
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

  reportValidity() {
    this.mensajeNativo = this.control?.validationMessage ?? '';
    return this.internos.checkValidity();
  }

  constructor() {
    super();
    this.addEventListener('invalid', () => {
      this.mensajeNativo = this.control?.validationMessage ?? '';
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
    const mensaje = this.error || this.mensajeNativo;
    const describe = [mensaje && `${this.idCampo}-error`, this.ayuda && `${this.idCampo}-ayuda`].filter(Boolean).join(' ');
    return html`
      ${this.etiqueta
        ? html`<label for=${this.idCampo} part="etiqueta"
            >${this.etiqueta}${this.requerido ? html` <span class="requerido" aria-hidden="true">*</span>` : nothing}</label
          >`
        : nothing}
      <div class="caja">
        <select
          id=${this.idCampo}
          part="selector"
          class="${mensaje ? 'invalido' : ''} ${this.value === '' && this.placeholder ? 'vacio' : ''}"
          name=${this.name || nothing}
          autocomplete=${this.autocomplete || nothing}
          ?required=${this.requerido}
          ?disabled=${this.deshabilitado}
          aria-describedby=${describe || nothing}
          aria-invalid=${mensaje ? 'true' : nothing}
          @input=${this.alCambiar}
          @change=${this.alCambiar}
        >
          ${this.placeholder ? html`<option value="" ?selected=${this.value === ''} disabled>${this.placeholder}</option>` : nothing}
          ${this.renderOpciones()}
        </select>
        <span class="flecha">${iconoChevronDown}</span>
      </div>
      ${mensaje ? html`<p class="error" id="${this.idCampo}-error" role="alert">${mensaje}</p>` : nothing}
      ${this.ayuda ? html`<p class="ayuda" id="${this.idCampo}-ayuda">${this.ayuda}</p>` : nothing}
    `;
  }

  private renderOpciones() {
    const opcion = (o: OpcionSelector) =>
      html`<option .value=${o.valor} ?selected=${o.valor === this.value} ?disabled=${!!o.deshabilitada}>
        ${o.etiqueta ?? o.valor}
      </option>`;
    const grupos = new Map<string, OpcionSelector[]>();
    const sueltas: OpcionSelector[] = [];
    for (const o of this.opciones) {
      if (!o.grupo) sueltas.push(o);
      else grupos.set(o.grupo, [...(grupos.get(o.grupo) ?? []), o]);
    }
    return html`${sueltas.map(opcion)}${[...grupos].map(
      ([titulo, lista]) => html`<optgroup label=${titulo}>${lista.map(opcion)}</optgroup>`,
    )}`;
  }

  protected override updated(cambios: PropertyValues<this>) {
    super.updated(cambios);
    // Las opciones pueden llegar después del valor: se vuelve a fijar.
    // Sin valor ni placeholder, el `<select>` queda en la primera opción, como el nativo.
    if (this.control && (this.value !== '' || this.placeholder) && this.control.value !== this.value) {
      this.control.value = this.value;
    }
    this.sincronizar();
  }

  private sincronizar() {
    if (!this.control) return;
    this.internos.setFormValue(this.control.value);
    if (this.error) {
      this.internos.setValidity({ customError: true }, this.error, this.control);
    } else if (!this.control.validity.valid) {
      this.internos.setValidity(this.control.validity, this.control.validationMessage, this.control);
    } else {
      this.internos.setValidity({});
    }
  }

  private alCambiar(evento: Event) {
    this.value = this.control.value;
    this.mensajeNativo = '';
    // `change` no atraviesa el shadow DOM; `input` sí.
    if (evento.type === 'change') this.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-selector': LrSelector;
  }
}
