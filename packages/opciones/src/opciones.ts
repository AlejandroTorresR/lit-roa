import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, queryAll } from 'lit/decorators.js';
import { estilosBase, tokens } from '@lit-roa/base';

export interface Opcion {
  valor: string;
  /** Texto principal (por omisión `valor`). */
  etiqueta?: string;
  /** Segunda línea, más suave ("Llega en 2 a 4 días"). */
  descripcion?: string;
  /** Texto a la derecha ("$99.00", "Gratis"). */
  detalle?: string;
  deshabilitada?: boolean;
}

let contador = 0;

/**
 * Grupo de opciones de las que se elige una (radio botones), como tarjetas
 * o como lista sencilla. Sirve para "Envío a domicilio / Recoger en
 * sucursal", la sucursal o la forma de pago. Se maneja con flechas como
 * cualquier grupo de radio y participa en el `<form>` que lo contiene.
 *
 * Lanza el evento nativo `change`; lee `opciones.value`.
 */
@customElement('lr-opciones')
export class LrOpciones extends LitElement {
  static formAssociated = true;

  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      fieldset {
        margin: 0;
        padding: 0;
        border: 0;
        min-width: 0;
      }
      legend {
        padding: 0;
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
      }
      .requerido {
        color: var(--lr-color-peligro, #dc2626);
      }
      .lista {
        display: grid;
        grid-template-columns: repeat(var(--_columnas, 1), minmax(0, 1fr));
        gap: 0.5rem;
      }
      label {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        cursor: pointer;
      }
      :host([variante='tarjetas']) label {
        padding: 0.875rem 1rem;
        border: 1.5px solid var(--lr-opciones-borde, #d1d5db);
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-fondo);
        transition: border-color 0.12s, background 0.12s;
      }
      :host([variante='tarjetas']) label:hover {
        border-color: #9ca3af;
      }
      :host([variante='tarjetas']) label.elegida {
        border-color: var(--_color-primario);
        box-shadow: inset 0 0 0 1px var(--_color-primario);
        background: color-mix(in srgb, var(--_color-primario) 5%, var(--_color-fondo));
      }
      label.deshabilitada {
        cursor: not-allowed;
        opacity: 0.55;
      }
      input {
        appearance: none;
        flex: none;
        display: grid;
        place-items: center;
        width: 1.25rem;
        height: 1.25rem;
        margin: 0.0625rem 0 0;
        border: 1.5px solid #9ca3af;
        border-radius: 50%;
        background: var(--_color-fondo);
        cursor: inherit;
      }
      input::before {
        content: '';
        width: 0.625rem;
        height: 0.625rem;
        border-radius: 50%;
        background: var(--_color-primario);
        transform: scale(0);
        transition: transform 0.12s;
      }
      input:checked {
        border-color: var(--_color-primario);
      }
      input:checked::before {
        transform: scale(1);
      }
      input:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .textos {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 0.125rem;
      }
      .etiqueta {
        font-weight: 600;
        font-size: 0.9375rem;
      }
      :host([variante='lista']) .etiqueta {
        font-weight: 400;
      }
      .descripcion {
        font-size: 0.8125rem;
        color: var(--_color-texto-suave);
      }
      .detalle {
        flex: none;
        font-weight: 600;
        font-size: 0.9375rem;
      }
      .error {
        margin: 0.375rem 0 0;
        font-size: 0.8125rem;
        color: var(--lr-color-peligro, #dc2626);
        font-weight: 500;
      }
    `,
  ];

  /** Título del grupo (se lee como `legend`). */
  @property() etiqueta = '';

  @property() name = '';

  @property() value = '';

  /** Opciones. Como atributo, en JSON. */
  @property({ type: Array }) opciones: Opcion[] = [];

  /** `tarjetas` (cajas con borde) o `lista` (radio botones sencillos). */
  @property({ reflect: true }) variante: 'tarjetas' | 'lista' = 'tarjetas';

  /** Columnas en pantallas anchas; en menos de 480 px siempre es una. */
  @property({ type: Number }) columnas = 1;

  @property() error = '';

  @property({ type: Boolean, reflect: true }) requerido = false;

  @property({ type: Boolean, reflect: true }) deshabilitado = false;

  @queryAll('input') private radios!: NodeListOf<HTMLInputElement>;

  private internos = this.attachInternals();
  private prefijo = `lr-opciones-${contador++}`;
  private valorInicial = '';

  get form() {
    return this.internos.form;
  }

  get validity() {
    return this.internos.validity;
  }

  checkValidity() {
    return this.internos.checkValidity();
  }

  private observador = new ResizeObserver(() => this.columnas > 1 && this.requestUpdate());

  override connectedCallback() {
    super.connectedCallback();
    this.valorInicial = this.value;
    // Las columnas dependen del ancho del componente, no de la pantalla.
    this.observador.observe(this);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.observador.disconnect();
  }

  formResetCallback() {
    this.value = this.valorInicial;
  }

  formDisabledCallback(deshabilitado: boolean) {
    this.deshabilitado = deshabilitado;
  }

  override focus(opciones?: FocusOptions) {
    const radios = [...(this.radios ?? [])];
    (radios.find((r) => r.checked) ?? radios.find((r) => !r.disabled))?.focus(opciones);
  }

  override render() {
    const columnas = this.columnas > 1 && this.offsetWidth >= 480 ? this.columnas : 1;
    return html`<fieldset
      ?disabled=${this.deshabilitado}
      aria-invalid=${this.error ? 'true' : nothing}
      aria-describedby=${this.error ? `${this.prefijo}-error` : nothing}
    >
      ${this.etiqueta
        ? html`<legend part="etiqueta">
            ${this.etiqueta}${this.requerido ? html` <span class="requerido" aria-hidden="true">*</span>` : nothing}
          </legend>`
        : nothing}
      <div class="lista" style="--_columnas: ${columnas}">
        ${this.opciones.map((o, i) => {
          const elegida = o.valor === this.value;
          const id = `${this.prefijo}-${i}`;
          return html`<label
            part="opcion"
            class="${elegida ? 'elegida' : ''} ${o.deshabilitada ? 'deshabilitada' : ''}"
            for=${id}
          >
            <input
              id=${id}
              type="radio"
              name=${this.prefijo}
              .value=${o.valor}
              .checked=${elegida}
              ?disabled=${!!o.deshabilitada}
              ?required=${this.requerido}
              aria-describedby=${o.descripcion ? `${id}-d` : nothing}
              @change=${() => this.elegir(o.valor)}
            />
            <span class="textos">
              <span class="etiqueta">${o.etiqueta ?? o.valor}</span>
              ${o.descripcion ? html`<span class="descripcion" id="${id}-d">${o.descripcion}</span>` : nothing}
            </span>
            ${o.detalle ? html`<span class="detalle">${o.detalle}</span>` : nothing}
          </label>`;
        })}
      </div>
      ${this.error ? html`<p class="error" id="${this.prefijo}-error" role="alert">${this.error}</p>` : nothing}
    </fieldset>`;
  }

  protected override updated(cambios: PropertyValues<this>) {
    super.updated(cambios);
    this.internos.setFormValue(this.value || null);
    const primero = this.radios?.[0];
    if (this.error) this.internos.setValidity({ customError: true }, this.error, primero);
    else if (this.requerido && !this.value) {
      this.internos.setValidity({ valueMissing: true }, 'Elige una opción.', primero);
    } else this.internos.setValidity({});
  }

  private elegir(valor: string) {
    this.value = valor;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-opciones': LrOpciones;
  }
}
