import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronDown, tokens } from '@lit-roa/base';

export interface DetalleCambioPestana {
  indice: number;
  /** Solo en modo acordeón: si la sección quedó abierta. */
  abierta?: boolean;
}

/**
 * Una sección de `<lr-pestanas>`. Su contenido es lo que se muestra al
 * elegir la pestaña.
 */
@customElement('lr-panel')
export class LrPanel extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    :host([hidden]) {
      display: none;
    }
  `;

  /** Texto de la pestaña. */
  @property() titulo = '';

  override updated() {
    this.dispatchEvent(new Event('lr-panel-cambio', { bubbles: true }));
  }

  override render() {
    return html`<slot></slot>`;
  }
}

/**
 * Pestañas (Descripción · Ingredientes · Envíos) que se vuelven acordeón
 * cuando el espacio es angosto. Cada sección es un `<lr-panel titulo="…">`.
 *
 * @fires cambio-pestana - `detail`: `{ indice }`; en acordeón también `abierta`.
 * @slot - Los `<lr-panel>`.
 */
@customElement('lr-pestanas')
export class LrPestanas extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      [role='tablist'] {
        display: flex;
        gap: 0.25rem;
        overflow-x: auto;
        scrollbar-width: none;
        border-bottom: 1px solid var(--_color-borde);
      }
      .pestana {
        all: unset;
        flex: none;
        padding: 0.75rem 1rem;
        margin-bottom: -1px;
        border-bottom: 2px solid transparent;
        color: var(--_color-texto-suave);
        font-weight: 600;
        font-size: 0.9375rem;
        cursor: pointer;
        white-space: nowrap;
      }
      .pestana:hover {
        color: var(--_color-texto);
      }
      .pestana[aria-selected='true'] {
        color: var(--lr-pestanas-activa, var(--_color-primario));
        border-bottom-color: currentColor;
      }
      [role='tabpanel'] {
        padding: var(--lr-pestanas-relleno, 1.25rem 0.25rem);
        color: var(--_color-texto);
        line-height: 1.6;
      }
      [role='tabpanel']:focus-visible,
      .pestana:focus-visible,
      .cabeza:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: -2px;
        border-radius: 4px;
      }
      .seccion {
        border-bottom: 1px solid var(--_color-borde);
      }
      .seccion:first-child {
        border-top: 1px solid var(--_color-borde);
      }
      h3 {
        margin: 0;
        font: inherit;
      }
      .cabeza {
        all: unset;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        width: 100%;
        padding: 1rem 0.25rem;
        font-weight: 600;
        color: var(--_color-texto);
        cursor: pointer;
      }
      .cabeza svg {
        flex: none;
        font-size: 1.125rem;
        color: var(--_color-texto-suave);
        transition: transform 0.2s;
      }
      .cabeza[aria-expanded='true'] svg {
        transform: rotate(180deg);
      }
      .seccion .contenido {
        padding: 0 0.25rem 1.25rem;
        color: var(--_color-texto);
        line-height: 1.6;
      }
      @media (prefers-reduced-motion: reduce) {
        .cabeza svg {
          transition: none;
        }
      }
    `,
  ];

  /** `auto` = pestañas, y acordeón si el ancho es menor a `ancho-acordeon`. */
  @property() modo: 'auto' | 'pestanas' | 'acordeon' = 'auto';

  /** Ancho (px) debajo del cual `auto` usa acordeón. */
  @property({ type: Number, attribute: 'ancho-acordeon' }) anchoAcordeon = 600;

  /** Pestaña elegida (o sección abierta al iniciar en acordeón). */
  @property({ type: Number, reflect: true }) activa = 0;

  /** En acordeón, permite varias secciones abiertas a la vez. */
  @property({ type: Boolean }) multiples = false;

  @property() etiqueta = 'Información del producto';

  @state() private paneles: LrPanel[] = [];
  @state() private angosto = false;
  @state() private abiertas = new Set<number>([0]);

  private observador?: ResizeObserver;
  private hijos = new MutationObserver(() => this.leerPaneles());
  private static contador = 0;
  private uid = `lr-pestanas-${++LrPestanas.contador}`;

  override connectedCallback() {
    super.connectedCallback();
    this.observador = new ResizeObserver(([e]) => (this.angosto = e.contentRect.width < this.anchoAcordeon));
    this.observador.observe(this);
    this.hijos.observe(this, { childList: true });
    this.addEventListener('lr-panel-cambio', this.leerPaneles);
    this.leerPaneles();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.observador?.disconnect();
    this.hijos.disconnect();
    this.removeEventListener('lr-panel-cambio', this.leerPaneles);
  }

  override willUpdate(cambios: Map<string, unknown>) {
    if (cambios.has('activa') && !this.multiples) this.abiertas = new Set([this.activa]);
  }

  private get acordeon() {
    return this.modo === 'acordeon' || (this.modo === 'auto' && this.angosto);
  }

  override render() {
    const lista = this.paneles;
    // Cada panel va a su propio slot para poder intercalar las cabezas del acordeón.
    lista.forEach((p, i) => (p.slot = `p${i}`));
    if (this.acordeon) {
      return html`<div class="acordeon">
        ${lista.map((p, i) => {
          const abierta = this.abiertas.has(i);
          return html`<div class="seccion">
            <h3>
              <button
                class="cabeza"
                id="${this.uid}-c${i}"
                aria-expanded=${abierta}
                aria-controls="${this.uid}-s${i}"
                @click=${() => this.alternar(i)}
              >
                ${p.titulo}${iconoChevronDown}
              </button>
            </h3>
            <div class="contenido" id="${this.uid}-s${i}" role="region" aria-labelledby="${this.uid}-c${i}" ?hidden=${!abierta}>
              <slot name="p${i}"></slot>
            </div>
          </div>`;
        })}
      </div>`;
    }
    const activa = Math.min(Math.max(0, this.activa), Math.max(0, lista.length - 1));
    return html`<div role="tablist" aria-label=${this.etiqueta} @keydown=${this.alTeclado}>
        ${lista.map(
          (p, i) => html`<button
            class="pestana"
            role="tab"
            id="${this.uid}-t${i}"
            aria-selected=${i === activa}
            aria-controls="${this.uid}-p${i}"
            tabindex=${i === activa ? 0 : -1}
            @click=${() => this.elegir(i)}
          >
            ${p.titulo}
          </button>`
        )}
      </div>
      ${lista.map(
        (_, i) => html`<div role="tabpanel" id="${this.uid}-p${i}" aria-labelledby="${this.uid}-t${i}" tabindex="0" ?hidden=${i !== activa}>
          <slot name="p${i}"></slot>
        </div>`
      )} `;
  }

  private leerPaneles = () => {
    const nuevos = Array.from(this.children).filter((h): h is LrPanel => h.localName === 'lr-panel');
    const iguales = nuevos.length === this.paneles.length && nuevos.every((p, i) => p === this.paneles[i]);
    if (iguales) this.requestUpdate();
    else this.paneles = nuevos;
  };

  private elegir(indice: number) {
    if (indice === this.activa) return;
    this.activa = indice;
    emitir<DetalleCambioPestana>(this, 'cambio-pestana', { indice });
  }

  private alternar(indice: number) {
    const abiertas = new Set(this.multiples ? this.abiertas : this.abiertas.has(indice) ? [indice] : []);
    const abierta = !abiertas.has(indice);
    if (abierta) abiertas.add(indice);
    else abiertas.delete(indice);
    this.abiertas = abiertas;
    if (abierta && !this.multiples) this.activa = indice;
    emitir<DetalleCambioPestana>(this, 'cambio-pestana', { indice, abierta });
  }

  private alTeclado(evento: KeyboardEvent) {
    const total = this.paneles.length;
    const mapa: Record<string, number> = {
      ArrowRight: this.activa + 1,
      ArrowLeft: this.activa - 1,
      Home: 0,
      End: total - 1,
    };
    if (!(evento.key in mapa) || !total) return;
    evento.preventDefault();
    const nuevo = (mapa[evento.key] + total) % total;
    this.elegir(nuevo);
    this.updateComplete.then(() => (this.renderRoot.querySelector(`#${this.uid}-t${nuevo}`) as HTMLElement | null)?.focus());
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-pestanas': LrPestanas;
    'lr-panel': LrPanel;
  }
}
