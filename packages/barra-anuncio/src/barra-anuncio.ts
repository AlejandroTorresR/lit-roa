import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronLeft, iconoChevronRight, iconoX, tokens } from '@lit-roa/base';

export interface MensajeAnuncio {
  texto: string;
  /** Texto de la liga, ej. "Ver más". */
  liga?: string;
  href?: string;
  id?: string;
}

export interface DetalleClicAnuncio {
  mensaje: MensajeAnuncio;
}

/**
 * Barra delgada de anuncio arriba del sitio ("Envío gratis desde $999").
 * Con varios mensajes los va rotando. Se puede cerrar; con `recordar` no
 * vuelve a salir en ese navegador hasta que cambie el texto.
 *
 * @fires clic-anuncio - Al tocar la liga de un mensaje. `detail`: `{ mensaje }`.
 * @fires cerrar - Al cerrarla.
 * @slot icono - Ícono antes del texto.
 */
@customElement('lr-barra-anuncio')
export class LrBarraAnuncio extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        background: var(--lr-anuncio-fondo, #111827);
        color: var(--lr-anuncio-texto, #f9fafb);
        font-size: 0.8125rem;
      }
      :host([oculta]) {
        display: none;
      }
      .barra {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: var(--lr-anuncio-ancho, 1160px);
        min-height: 2.5rem;
        margin: 0 auto;
        padding: 0.375rem 0.5rem;
      }
      .mensaje {
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        min-width: 0;
        text-align: center;
        animation: entrar 0.3s ease-out;
      }
      ::slotted([slot='icono']) {
        display: inline-flex;
        font-size: 1.1em;
      }
      a {
        color: inherit;
        font-weight: 700;
        text-underline-offset: 3px;
        white-space: nowrap;
      }
      button {
        all: unset;
        display: grid;
        place-items: center;
        flex: none;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: 999px;
        cursor: pointer;
        opacity: 0.8;
      }
      button:hover {
        opacity: 1;
        background: rgb(255 255 255 / 0.12);
      }
      a:focus-visible,
      button:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
      }
      .espacio {
        width: 1.75rem;
        flex: none;
      }
      @keyframes entrar {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .mensaje {
          animation: none;
        }
      }
    `,
  ];

  /** Mensajes. Como atributo, en JSON. Para uno solo puedes usar `texto`. */
  @property({ type: Array }) mensajes: MensajeAnuncio[] = [];

  /** Atajo para un solo mensaje. */
  @property() texto = '';

  /** Milisegundos entre mensajes. */
  @property({ type: Number }) intervalo = 5000;

  /** Muestra la X para cerrarla. */
  @property({ type: Boolean }) cerrable = false;

  /** Clave para recordar en este navegador que la cerraron. */
  @property() recordar = '';

  @property({ type: Boolean, reflect: true }) oculta = false;

  @state() private indice = 0;

  private temporizador?: ReturnType<typeof setInterval>;

  override connectedCallback() {
    super.connectedCallback();
    if (this.recordar) {
      try {
        if (localStorage.getItem(this.claveRecordar()) === this.firma()) this.oculta = true;
      } catch {
        /* sin almacenamiento disponible */
      }
    }
    this.programar();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.temporizador);
  }

  override updated(cambios: Map<string, unknown>) {
    if (cambios.has('oculta') && cambios.get('oculta') !== undefined && !this.oculta) this.programar();
  }

  override render() {
    const lista = this.lista();
    if (!lista.length || this.oculta) return nothing;
    const m = lista[this.indice % lista.length];
    const varios = lista.length > 1;
    return html`<div
      class="barra"
      role="region"
      aria-label="Anuncios"
      @mouseenter=${() => clearInterval(this.temporizador)}
      @mouseleave=${() => this.programar()}
      @focusin=${() => clearInterval(this.temporizador)}
      @focusout=${() => this.programar()}
    >
      ${varios
        ? html`<button aria-label="Anuncio anterior" @click=${() => this.mover(-1)}>${iconoChevronLeft}</button>`
        : html`<span class="espacio"></span>`}
      <p class="mensaje" style="margin:0" aria-live="polite">
        <slot name="icono"></slot>
        <span>${m.texto}</span>
        ${m.liga ? html`<a href=${m.href || '#'} @click=${(e: MouseEvent) => this.alClic(e, m)}>${m.liga}</a>` : nothing}
      </p>
      ${varios ? html`<button aria-label="Anuncio siguiente" @click=${() => this.mover(1)}>${iconoChevronRight}</button>` : nothing}
      ${this.cerrable
        ? html`<button aria-label="Cerrar anuncio" @click=${this.cerrar}>${iconoX}</button>`
        : varios
        ? nothing
        : html`<span class="espacio"></span>`}
    </div>`;
  }

  /** Oculta la barra (y la recuerda si hay `recordar`). */
  cerrar() {
    this.oculta = true;
    clearInterval(this.temporizador);
    if (this.recordar) {
      try {
        localStorage.setItem(this.claveRecordar(), this.firma());
      } catch {
        /* sin almacenamiento disponible */
      }
    }
    emitir(this, 'cerrar');
  }

  private lista(): MensajeAnuncio[] {
    return this.mensajes.length ? this.mensajes : this.texto ? [{ texto: this.texto }] : [];
  }

  private claveRecordar() {
    return `lr-barra-anuncio:${this.recordar}`;
  }

  /** Cambia si cambian los textos, para volver a mostrar anuncios nuevos. */
  private firma() {
    return this.lista()
      .map((m) => m.texto)
      .join('|');
  }

  private mover(paso: number) {
    const total = this.lista().length;
    this.indice = (this.indice + paso + total) % total;
    this.programar();
  }

  private programar() {
    clearInterval(this.temporizador);
    if (this.lista().length < 2 || !this.intervalo || this.oculta) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.temporizador = setInterval(() => this.mover(1), this.intervalo);
  }

  private alClic(evento: MouseEvent, mensaje: MensajeAnuncio) {
    if (mensaje.href && (evento.ctrlKey || evento.metaKey)) return;
    evento.preventDefault();
    emitir<DetalleClicAnuncio>(this, 'clic-anuncio', { mensaje });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-barra-anuncio': LrBarraAnuncio;
  }
}
