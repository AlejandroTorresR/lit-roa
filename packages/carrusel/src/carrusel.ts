import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronLeft, iconoChevronRight, iconoPlayerPause, iconoPlayerPlay, tokens } from '@lit-roa/base';

export interface DetalleCambioDiapositiva {
  indice: number;
}

/**
 * Carrusel de diapositivas (por ejemplo `<lr-banner>`). Avanza solo cada
 * `intervalo` ms, se pausa con el mouse encima, al enfocar algo adentro o si
 * la persona prefiere menos movimiento; tiene botón de pausa, flechas,
 * puntos y se desliza con el dedo.
 *
 * Con `por-vista` mayor a 1 muestra varias a la vez (carrusel de productos).
 *
 * @fires cambio-diapositiva - `detail`: `{ indice }`.
 * @slot - Las diapositivas.
 */
@customElement('lr-carrusel')
export class LrCarrusel extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        position: relative;
        --_por-vista: 1;
        --_hueco: var(--lr-carrusel-espacio, 0px);
      }
      .marco {
        position: relative;
      }
      .pista {
        display: flex;
        gap: var(--_hueco);
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        border-radius: var(--lr-carrusel-radio, var(--_radio));
      }
      .pista::-webkit-scrollbar {
        display: none;
      }
      ::slotted(*) {
        flex: 0 0 calc((100% - (var(--_por-vista) - 1) * var(--_hueco)) / var(--_por-vista));
        scroll-snap-align: start;
        box-sizing: border-box;
        min-width: 0;
      }
      /* Deja lugar a los puntos debajo del contenido de cada banner. */
      :host([puntos-encima]) ::slotted(*) {
        --lr-banner-relleno-abajo: 3.5rem;
      }
      .flecha {
        all: unset;
        position: absolute;
        top: calc(50% - 1.375rem);
        display: grid;
        place-items: center;
        width: 2.75rem;
        height: 2.75rem;
        border-radius: 999px;
        background: rgb(255 255 255 / 0.92);
        color: #111827;
        font-size: 1.25rem;
        box-shadow: 0 2px 10px rgb(0 0 0 / 0.18);
        cursor: pointer;
        z-index: 1;
      }
      .flecha:disabled {
        opacity: 0;
        pointer-events: none;
      }
      .anterior {
        left: 0.75rem;
      }
      .siguiente {
        right: 0.75rem;
      }
      .controles {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.75rem;
        margin-top: 0.75rem;
      }
      :host([puntos-encima]) .controles {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0.75rem;
        margin: 0;
      }
      .puntos {
        display: flex;
        gap: 0.25rem;
      }
      .punto {
        all: unset;
        display: grid;
        place-items: center;
        width: 1.5rem;
        height: 1.5rem;
        cursor: pointer;
      }
      .punto i {
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 999px;
        background: var(--lr-carrusel-punto, #d1d5db);
        transition: width 0.2s;
      }
      .punto[aria-current='true'] i {
        width: 1.5rem;
        background: var(--lr-carrusel-punto-activo, var(--_color-primario));
      }
      :host([puntos-encima]) .punto i {
        background: rgb(255 255 255 / 0.6);
      }
      :host([puntos-encima]) .punto[aria-current='true'] i {
        background: #fff;
      }
      .pausa {
        all: unset;
        display: grid;
        place-items: center;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: 999px;
        color: var(--_color-texto-suave);
        font-size: 1rem;
        cursor: pointer;
      }
      :host([puntos-encima]) .pausa {
        color: #fff;
      }
      .flecha:focus-visible,
      .punto:focus-visible,
      .pausa:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      @media (max-width: 640px) {
        .flecha {
          display: none;
        }
      }
    `,
  ];

  /** Milisegundos entre diapositivas. `0` = no avanza solo. */
  @property({ type: Number }) intervalo = 6000;

  /** Diapositivas visibles a la vez (en pantallas de hasta 640 px se usa `por-vista-celular`). */
  @property({ type: Number, attribute: 'por-vista' }) porVista = 1;

  @property({ type: Number, attribute: 'por-vista-celular' })
  porVistaCelular = 1;

  /** Pone los puntos encima de la imagen (para banners). */
  @property({ type: Boolean, reflect: true, attribute: 'puntos-encima' })
  puntosEncima = false;

  /** Vuelve al inicio después de la última. */
  @property({ type: Boolean }) ciclico = true;

  @property() etiqueta = 'Promociones';

  @state() private indice = 0;
  @state() private total = 0;
  @state() private pausadoPorPersona = false;
  @state() private celular = false;

  @query('.pista') private pista!: HTMLElement;

  private temporizador?: ReturnType<typeof setInterval>;
  private finDesplazamiento?: ReturnType<typeof setTimeout>;
  private desplazandoPorCodigo = false;
  private encima = false;
  private observador?: ResizeObserver;

  override connectedCallback() {
    super.connectedCallback();
    this.observador = new ResizeObserver(() => (this.celular = window.matchMedia('(max-width: 640px)').matches));
    this.observador.observe(this);
    this.addEventListener('mouseenter', () => ((this.encima = true), this.detener()));
    this.addEventListener('mouseleave', () => ((this.encima = false), this.programar()));
    this.addEventListener('focusin', () => ((this.encima = true), this.detener()));
    this.addEventListener('focusout', () => ((this.encima = false), this.programar()));
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.detener();
    this.observador?.disconnect();
  }

  override render() {
    const vista = this.vistaActual();
    const paginas = Math.max(1, this.total - vista + 1);
    const autoplay = this.intervalo > 0 && paginas > 1 && !this.reducido();
    return html`
      <section aria-roledescription="carrusel" aria-label=${this.etiqueta} style="--_por-vista: ${vista}">
        <div class="marco">
          <div class="pista" aria-live=${autoplay && !this.pausadoPorPersona ? 'off' : 'polite'} @scroll=${this.alDesplazar}>
            <slot @slotchange=${this.contar}></slot>
          </div>
          ${paginas > 1 ? this.flechas(paginas) : nothing}
        </div>
        ${paginas > 1
          ? html`<div class="controles">
              ${autoplay
                ? html`<button class="pausa" aria-label=${this.pausadoPorPersona ? 'Reanudar' : 'Pausar'} @click=${this.alternarPausa}>
                    ${this.pausadoPorPersona ? iconoPlayerPlay : iconoPlayerPause}
                  </button>`
                : nothing}
              <div class="puntos">
                ${Array.from(
                  { length: paginas },
                  (_, i) => html`<button
                    class="punto"
                    aria-label="Ir a ${i + 1} de ${paginas}"
                    aria-current=${i === this.indice}
                    @click=${() => this.ir(i)}
                  >
                    <i></i>
                  </button>`
                )}
              </div>
            </div>`
          : nothing}
      </section>
    `;
  }

  private flechas(paginas: number) {
    return html`<button
        class="flecha anterior"
        aria-label="Anterior"
        ?disabled=${!this.ciclico && this.indice === 0}
        @click=${() => this.ir(this.indice - 1)}
      >
        ${iconoChevronLeft}
      </button>
      <button
        class="flecha siguiente"
        aria-label="Siguiente"
        ?disabled=${!this.ciclico && this.indice >= paginas - 1}
        @click=${() => this.ir(this.indice + 1)}
      >
        ${iconoChevronRight}
      </button>`;
  }

  /** Muestra la diapositiva `indice`. */
  ir(indice: number) {
    const paginas = Math.max(1, this.total - this.vistaActual() + 1);
    let nuevo = indice;
    if (this.ciclico) nuevo = (indice + paginas) % paginas;
    else nuevo = Math.min(Math.max(0, indice), paginas - 1);
    this.desplazandoPorCodigo = true;
    clearTimeout(this.finDesplazamiento);
    this.finDesplazamiento = setTimeout(() => (this.desplazandoPorCodigo = false), 600);
    this.pista.scrollTo({
      left: nuevo * this.paso(),
      behavior: this.reducido() ? 'instant' : 'smooth',
    });
    this.fijar(nuevo);
    this.programar();
  }

  private diapositivas() {
    return ((this.renderRoot.querySelector('slot') as HTMLSlotElement | null)?.assignedElements() as HTMLElement[]) ?? [];
  }

  private vistaActual() {
    return Math.max(1, this.celular ? this.porVistaCelular : this.porVista);
  }

  private fijar(indice: number) {
    if (indice === this.indice) return;
    this.indice = indice;
    emitir<DetalleCambioDiapositiva>(this, 'cambio-diapositiva', { indice });
  }

  private contar() {
    const lista = this.diapositivas();
    this.total = lista.length;
    lista.forEach((d, i) => {
      d.setAttribute('role', 'group');
      d.setAttribute('aria-roledescription', 'diapositiva');
      if (!d.hasAttribute('aria-label')) d.setAttribute('aria-label', `${i + 1} de ${lista.length}`);
    });
    this.programar();
  }

  /** Ancho de una diapositiva más el espacio entre ellas. */
  private paso() {
    const primera = this.diapositivas()[0];
    if (!primera) return this.pista.clientWidth;
    return primera.getBoundingClientRect().width + (parseFloat(getComputedStyle(this.pista).columnGap) || 0);
  }

  private alDesplazar() {
    if (this.desplazandoPorCodigo || !this.total) return;
    const cercano = Math.round(this.pista.scrollLeft / this.paso());
    this.fijar(Math.min(cercano, Math.max(0, this.total - this.vistaActual())));
  }

  private alternarPausa() {
    this.pausadoPorPersona = !this.pausadoPorPersona;
    if (this.pausadoPorPersona) this.detener();
    else this.programar();
  }

  private reducido() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private programar() {
    this.detener();
    if (!this.intervalo || this.encima || this.pausadoPorPersona || this.reducido() || this.total <= this.vistaActual()) return;
    this.temporizador = setInterval(() => this.ir(this.indice + 1), this.intervalo);
  }

  private detener() {
    clearInterval(this.temporizador);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-carrusel': LrCarrusel;
  }
}
