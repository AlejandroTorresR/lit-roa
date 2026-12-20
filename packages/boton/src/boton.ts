import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { estilosBase, tokens } from '@lit-roa/base';

export type VarianteBoton =
  | 'primario'
  | 'secundario'
  | 'contorno'
  | 'texto'
  | 'enlace'
  | 'peligro'
  | 'contorno-peligro';
export type TamanoBoton = 'chico' | 'mediano' | 'grande';

/** Campos en los que Enter envía el formulario (envío implícito del navegador). */
const CAMPOS_CON_ENTER = new Set([
  'text', 'search', 'email', 'url', 'tel', 'password', 'number',
  'date', 'datetime-local', 'month', 'time', 'week',
]);

/**
 * Botón. Con `href` se dibuja como liga. Con `tipo="submit"` envía el
 * formulario en el que está, aunque viva dentro del shadow DOM, y Enter
 * en un campo del formulario también lo envía (como un botón nativo).
 *
 * Acepta `disabled` además de `deshabilitado`, para que `[disabled]` de
 * Angular u otros frameworks funcione igual que en un `<button>`.
 *
 * Escucha el `click` normal en el elemento; si está deshabilitado o
 * cargando, el clic no se propaga.
 *
 * @slot - Texto del botón.
 * @slot inicio - Ícono antes del texto.
 * @slot fin - Ícono después del texto.
 */
@customElement('lr-boton')
export class LrBoton extends LitElement {
  static formAssociated = true;

  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-block;
        --_fondo: var(--_color-primario);
        --_texto: var(--_color-sobre-primario);
        --_borde: transparent;
      }
      :host([bloque]) {
        display: block;
      }
      :host([variante='secundario']) {
        --_fondo: var(--lr-boton-secundario-fondo, #f3f4f6);
        --_texto: var(--_color-texto);
      }
      :host([variante='contorno']) {
        --_fondo: transparent;
        --_texto: var(--_color-primario);
        --_borde: currentColor;
      }
      :host([variante='texto']) {
        --_fondo: transparent;
        --_texto: var(--_color-primario);
      }
      :host([variante='peligro']) {
        --_fondo: var(--lr-color-peligro, #dc2626);
        --_texto: #fff;
      }
      :host([variante='contorno-peligro']) {
        --_fondo: transparent;
        --_texto: var(--lr-color-peligro, #dc2626);
        --_borde: currentColor;
      }
      :host([variante='enlace']) {
        display: inline;
        --_fondo: transparent;
        --_texto: var(--_color-primario);
      }
      .boton {
        all: unset;
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        width: 100%;
        min-height: 2.5rem;
        padding: 0 1.125rem;
        border: 1.5px solid var(--_borde);
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_fondo);
        color: var(--_texto);
        font: inherit;
        font-weight: 600;
        font-size: 0.9375rem;
        line-height: 1.2;
        text-align: center;
        cursor: pointer;
        user-select: none;
        transition: filter 0.15s, background 0.15s;
      }
      :host([tamano='chico']) .boton {
        min-height: 2rem;
        padding: 0 0.75rem;
        font-size: 0.8125rem;
      }
      :host([tamano='grande']) .boton {
        min-height: 3rem;
        padding: 0 1.5rem;
        font-size: 1.0625rem;
      }
      .boton:hover {
        filter: brightness(0.93);
      }
      :host([variante='contorno']) .boton:hover,
      :host([variante='texto']) .boton:hover {
        filter: none;
        background: color-mix(in srgb, var(--_color-primario) 8%, transparent);
      }
      :host([variante='contorno-peligro']) .boton:hover {
        filter: none;
        background: color-mix(in srgb, var(--lr-color-peligro, #dc2626) 8%, transparent);
      }
      /* Liga dentro del texto: sin caja, subrayada y sin alto mínimo. */
      :host([variante='enlace']) .boton {
        display: inline;
        width: auto;
        min-height: 0;
        padding: 0;
        font-size: inherit;
        line-height: inherit;
        border: 0;
        font-weight: inherit;
        text-decoration: underline;
        text-underline-offset: 0.15em;
      }
      :host([variante='enlace']) .boton:hover {
        filter: none;
        text-decoration-thickness: 2px;
      }
      .boton:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      :host([deshabilitado]) .boton,
      :host([disabled]) .boton,
      :host(:disabled) .boton,
      :host([cargando]) .boton {
        opacity: 0.55;
        cursor: not-allowed;
        filter: none;
      }
      .giro {
        width: 1em;
        height: 1em;
        border: 2px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: girar 0.7s linear infinite;
      }
      @keyframes girar {
        to {
          transform: rotate(360deg);
        }
      }
      ::slotted([slot='inicio']),
      ::slotted([slot='fin']) {
        display: inline-flex;
        font-size: 1.15em;
      }
    `,
  ];

  @property({ reflect: true }) variante: VarianteBoton = 'primario';

  @property({ reflect: true }) tamano: TamanoBoton = 'mediano';

  /** `button`, `submit` o `reset`. */
  @property() tipo: 'button' | 'submit' | 'reset' = 'button';

  /** Si se indica, se dibuja como liga. */
  @property() href = '';

  @property() target = '';

  @property({ type: Boolean, reflect: true }) deshabilitado = false;

  /** Igual que `deshabilitado`; existe para `[disabled]` de Angular y similares. */
  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Muestra un indicador de carga y bloquea el clic. */
  @property({ type: Boolean, reflect: true }) cargando = false;

  /** Ocupa todo el ancho disponible. */
  @property({ type: Boolean, reflect: true }) bloque = false;

  /** Texto accesible cuando el botón solo tiene un ícono. */
  @property() etiqueta = '';

  private internos = this.attachInternals();

  /** Deshabilitado por un `<fieldset disabled>` que lo contiene. */
  private porFieldset = false;

  /** Formulario al que se le escucha Enter. */
  private formularioEscuchado: HTMLFormElement | null = null;

  private alTeclear = (e: KeyboardEvent) => this.enterEnFormulario(e);

  constructor() {
    super();
    // Detiene el clic antes que los oyentes del sitio cuando está bloqueado.
    this.addEventListener('click', (e) => this.alClic(e), { capture: true });
  }

  private get bloqueado() {
    return this.deshabilitado || this.disabled || this.porFieldset || this.cargando;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.escucharFormulario();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.soltarFormulario();
  }

  /** El navegador avisa cuando cambia el formulario del elemento. */
  formAssociatedCallback() {
    this.escucharFormulario();
  }

  formDisabledCallback(deshabilitado: boolean) {
    this.porFieldset = deshabilitado;
    this.requestUpdate();
  }

  protected override updated(cambios: Map<string, unknown>) {
    if (cambios.has('tipo')) this.escucharFormulario();
  }

  private escucharFormulario() {
    const formulario = this.isConnected && this.tipo === 'submit' ? this.internos.form : null;
    if (formulario === this.formularioEscuchado) return;
    this.soltarFormulario();
    formulario?.addEventListener('keydown', this.alTeclear);
    this.formularioEscuchado = formulario;
  }

  private soltarFormulario() {
    this.formularioEscuchado?.removeEventListener('keydown', this.alTeclear);
    this.formularioEscuchado = null;
  }

  /**
   * Envío implícito: Enter en un campo de texto envía el formulario. El
   * navegador solo lo hace con botones nativos, así que lo hace el primer
   * `lr-boton` de envío cuando el formulario no tiene uno nativo.
   */
  private enterEnFormulario(e: KeyboardEvent) {
    if (e.key !== 'Enter' || e.defaultPrevented || e.isComposing) return;
    if (e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
    const campo = e.target;
    if (!(campo instanceof HTMLInputElement) || !CAMPOS_CON_ENTER.has(campo.type)) return;
    const formulario = this.formularioEscuchado;
    if (!formulario || campo.form !== formulario) return;
    const nativo = formulario.querySelector(
      'button:not([type]), button[type="submit"], input[type="submit"], input[type="image"]',
    );
    if (nativo) return;
    const primero = [...formulario.querySelectorAll('lr-boton')].find(
      (b) => b.tipo === 'submit' && b.internos.form === formulario,
    );
    if (primero !== this) return;
    e.preventDefault();
    if (!this.bloqueado) formulario.requestSubmit();
  }

  override render() {
    const contenido = html`
      ${this.cargando ? html`<span class="giro" aria-hidden="true"></span>` : html`<slot name="inicio"></slot>`}
      <slot></slot>
      <slot name="fin"></slot>
    `;
    const bloqueado = this.bloqueado;

    if (this.href) {
      return html`<a
        class="boton"
        part="boton"
        href=${bloqueado ? nothing : this.href}
        target=${this.target || nothing}
        rel=${this.target === '_blank' ? 'noopener noreferrer' : nothing}
        role=${bloqueado ? 'link' : nothing}
        aria-disabled=${bloqueado ? 'true' : nothing}
        aria-label=${this.etiqueta || nothing}
        aria-busy=${this.cargando ? 'true' : nothing}
        >${contenido}</a
      >`;
    }
    return html`<button
      class="boton"
      part="boton"
      type="button"
      ?disabled=${this.deshabilitado || this.disabled || this.porFieldset}
      aria-disabled=${this.cargando ? 'true' : nothing}
      aria-label=${this.etiqueta || nothing}
      aria-busy=${this.cargando ? 'true' : nothing}
    >
      ${contenido}
    </button>`;
  }

  private alClic(evento: MouseEvent) {
    if (this.bloqueado) {
      evento.preventDefault();
      evento.stopImmediatePropagation();
      return;
    }
    const formulario = this.internos.form;
    if (!formulario || this.href) return;
    if (this.tipo === 'submit') formulario.requestSubmit();
    else if (this.tipo === 'reset') formulario.reset();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-boton': LrBoton;
  }
}
