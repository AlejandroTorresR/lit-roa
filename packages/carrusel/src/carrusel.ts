import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { keyed } from 'lit/directives/keyed.js';
import EmblaCarousel, { type EmblaCarouselType, type EmblaOptionsType } from 'embla-carousel';
import Fade from 'embla-carousel-fade';
import { emitir, estilosBase, iconoChevronLeft, iconoChevronRight, iconoPlayerPause, iconoPlayerPlay, tokens } from '@lit-roa/base';

export interface DetalleCambioDiapositiva {
  indice: number;
}

/**
 * Carrusel de diapositivas (por ejemplo `<lr-banner>`), hecho sobre
 * [Embla Carousel](https://www.embla-carousel.com). Avanza solo cada
 * `intervalo` ms, se pausa con el mouse encima, al enfocar algo adentro o si
 * la persona prefiere menos movimiento; tiene botón de pausa, flechas,
 * puntos o miniaturas, y se arrastra con el dedo o con el mouse.
 *
 * Con `por-vista` mayor a 1 muestra varias a la vez (carrusel de productos);
 * acepta decimales (`1.2`) para que se asome la siguiente.
 *
 * Con `pestanas` la navegación es una barra encima de la parte de abajo con
 * el título de cada diapositiva (`data-pestana` y `data-pestana-detalle`) y
 * una barra de avance; en celular quedan solo las barritas.
 * Las diapositivas reciben `--lr-carrusel-reserva-abajo` para dejar lugar a
 * la navegación cuando va encima (`puntos-encima` o `pestanas`).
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
        min-width: 0;
        --_por-vista: 1;
        --_hueco: var(--lr-carrusel-espacio, 0px);
      }
      /* Ojo: nada con position entre :host y las diapositivas. Embla mide con
         offsetLeft y, dentro de shadow DOM, las diapositivas del slot solo
         comparten offsetParent con la pista si es el propio :host. */
      .ventana {
        overflow: hidden;
        /* Que el ancho de las diapositivas no estire al carrusel (grid, flex). */
        contain: inline-size;
        border-radius: var(--lr-carrusel-radio, var(--_radio));
        touch-action: pan-y pinch-zoom;
      }
      :host(:not([sin-arrastre])) .ventana {
        cursor: grab;
      }
      :host(:not([sin-arrastre])) .ventana:active {
        cursor: grabbing;
      }
      .pista {
        display: flex;
        gap: var(--_hueco);
      }
      ::slotted(*) {
        flex: 0 0 calc((100% - (var(--_por-vista) - 1) * var(--_hueco)) / var(--_por-vista));
        box-sizing: border-box;
        min-width: 0;
      }
      /* Deja lugar a los puntos debajo del contenido de cada banner. */
      :host([puntos-encima]) ::slotted(*) {
        --lr-banner-relleno-abajo: 3.5rem;
        --lr-carrusel-reserva-abajo: 3.5rem;
      }
      :host([pestanas]) ::slotted(*) {
        --lr-carrusel-reserva-abajo: 4.75rem;
      }
      .pestanas {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(var(--_alto-ventana, 100%) - 4.25rem);
        height: 4.25rem;
        padding-inline: var(--lr-carrusel-pestanas-relleno, 0);
        display: flex;
        align-items: stretch;
        border-top: 1px solid rgb(255 255 255 / 0.18);
        background: var(--lr-carrusel-pestanas-fondo, rgb(8 10 25 / 0.35));
        backdrop-filter: blur(6px);
        border-radius: 0 0 var(--lr-carrusel-radio, var(--_radio)) var(--lr-carrusel-radio, var(--_radio));
        color: #fff;
        z-index: 1;
      }
      .pestanas .pausa {
        color: #fff;
        align-self: center;
        margin: 0 0.25rem 0 0.75rem;
        flex: none;
      }
      .pestana {
        all: unset;
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        padding: 0.75rem 1rem;
        border-left: 1px solid rgb(255 255 255 / 0.12);
        font-size: 0.875rem;
        line-height: 1.3;
        opacity: 0.7;
        cursor: pointer;
        transition: opacity 0.2s;
      }
      .pestana:first-of-type {
        border-left: 0;
      }
      .pestana:hover,
      .pestana[aria-current='true'] {
        opacity: 1;
      }
      .pestana small,
      .pestana span {
        display: block;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .pestana small {
        font-size: 0.6875rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        opacity: 0.8;
      }
      .pestana::before {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        top: -1px;
        height: 3px;
        background: rgb(255 255 255 / 0.25);
        opacity: 0;
      }
      .pestana[aria-current='true']::before {
        opacity: 1;
      }
      .avance {
        position: absolute;
        left: 0;
        top: -1px;
        height: 3px;
        width: 100%;
        background: var(--lr-carrusel-avance, #facc15);
        transform-origin: left;
      }
      :host([data-corriendo]) .avance {
        animation: avance var(--_duracion, 6000ms) linear both;
      }
      @keyframes avance {
        from {
          transform: scaleX(0);
        }
        to {
          transform: scaleX(1);
        }
      }
      .pestana:focus-visible {
        outline: 2px solid #fff;
        outline-offset: -4px;
      }
      .flecha {
        all: unset;
        position: absolute;
        top: calc(var(--_alto-ventana, 100%) / 2 - 1.375rem);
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
        top: calc(var(--_alto-ventana, 100%) - 2.25rem);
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
      .miniaturas {
        display: flex;
        gap: 0.5rem;
        margin-top: 0.75rem;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px;
      }
      .miniaturas::-webkit-scrollbar {
        display: none;
      }
      .miniatura {
        all: unset;
        flex: 0 0 var(--lr-carrusel-miniatura, 4.5rem);
        aspect-ratio: 1;
        border-radius: calc(var(--_radio) * 0.75);
        overflow: hidden;
        background: #f3f4f6;
        opacity: 0.55;
        cursor: pointer;
        transition: opacity 0.2s;
        outline: 2px solid transparent;
        outline-offset: -2px;
      }
      .miniatura:hover {
        opacity: 0.85;
      }
      .miniatura[aria-current='true'] {
        opacity: 1;
        outline-color: var(--lr-carrusel-punto-activo, var(--_color-primario));
      }
      .miniatura img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .miniatura span {
        display: grid;
        place-items: center;
        height: 100%;
        font-size: 0.875rem;
        color: var(--_color-texto-suave);
      }
      .flecha:focus-visible,
      .punto:focus-visible,
      .pausa:focus-visible,
      .miniatura:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      @media (max-width: 640px) {
        .flecha {
          display: none;
        }
        :host([pestanas]) ::slotted(*) {
          --lr-carrusel-reserva-abajo: 2.75rem;
        }
        .pestanas {
          top: calc(var(--_alto-ventana, 100%) - 2.25rem);
          height: 2.25rem;
          gap: 0.375rem;
          align-items: center;
          padding: 0 1rem;
          border: 0;
          background: none;
          backdrop-filter: none;
        }
        .pestanas .pausa {
          margin: 0 0.25rem 0 -0.25rem;
        }
        .pestana {
          height: 1.5rem;
          padding: 0;
          border: 0;
          opacity: 1;
        }
        .pestana small,
        .pestana span {
          display: none;
        }
        .pestana::before,
        .avance {
          top: calc(50% - 1.5px);
          border-radius: 3px;
        }
        .pestana::before {
          opacity: 1;
          background: rgb(255 255 255 / 0.35);
        }
        .pestana.vista::before {
          background: #fff;
        }
      }
    `,
  ];

  /** Milisegundos entre diapositivas. `0` = no avanza solo. */
  @property({ type: Number }) intervalo = 6000;

  /** Diapositivas visibles a la vez; acepta decimales (`1.2`). En pantallas de hasta 640 px se usa `por-vista-celular`. */
  @property({ type: Number, attribute: 'por-vista' }) porVista = 1;

  @property({ type: Number, attribute: 'por-vista-celular' })
  porVistaCelular = 1;

  /** Pone los puntos encima de la imagen (para banners). */
  @property({ type: Boolean, reflect: true, attribute: 'puntos-encima' })
  puntosEncima = false;

  /** Ciclo infinito: después de la última sigue la primera, sin regresar. Para quitarlo: `ciclico="false"`. */
  @property({ converter: (valor) => valor !== 'false' }) ciclico = true;

  /** `deslizar` (por omisión) o `desvanecer` (fundido; muestra una a la vez). */
  @property() efecto: 'deslizar' | 'desvanecer' = 'deslizar';

  /** Dónde queda la diapositiva activa cuando se ven varias: `inicio` o `centro`. */
  @property() alinear: 'inicio' | 'centro' = 'inicio';

  /** Las flechas y el autoavance mueven una vista completa en lugar de una diapositiva. */
  @property({ type: Boolean, attribute: 'por-pagina' }) porPagina = false;

  /** Muestra miniaturas en lugar de puntos (toma `data-miniatura`, `imagen` o el primer `<img>` de cada diapositiva). */
  @property({ type: Boolean }) miniaturas = false;

  /**
   * Navegación con pestañas encima de la parte de abajo (título de cada diapositiva y barra de
   * avance). Toma `data-pestana` y `data-pestana-detalle` de cada diapositiva.
   */
  @property({ type: Boolean, reflect: true }) pestanas = false;

  /** Desactiva arrastrar con el dedo o el mouse. */
  @property({ type: Boolean, reflect: true, attribute: 'sin-arrastre' })
  sinArrastre = false;

  @property() etiqueta = 'Promociones';

  @state() private indice = 0;
  @state() private paginas = 1;
  @state() private puedeAnterior = false;
  @state() private puedeSiguiente = false;
  @state() private pausadoPorPersona = false;
  @state() private celular = false;
  @state() private lista: HTMLElement[] = [];
  /** Cambia cada vez que se reinicia el temporizador, para reiniciar la barra de avance. */
  @state() private ciclo = 0;

  @query('.ventana') private ventana!: HTMLElement;
  @query('.pista') private pista!: HTMLElement;
  @query('.miniaturas') private tiraMiniaturas?: HTMLElement;

  private embla?: EmblaCarouselType;
  private temporizador?: ReturnType<typeof setInterval>;
  private encima = false;
  private arrastrando = false;
  private observador?: ResizeObserver;

  override connectedCallback() {
    super.connectedCallback();
    this.observador = new ResizeObserver(() => {
      this.celular = window.matchMedia('(max-width: 640px)').matches;
      if (this.ventana) this.style.setProperty('--_alto-ventana', `${this.ventana.offsetHeight}px`);
    });
    this.observador.observe(this);
    this.addEventListener('mouseenter', this.alEntrar);
    this.addEventListener('mouseleave', this.alSalir);
    this.addEventListener('focusin', this.alEntrar);
    this.addEventListener('focusout', this.alSalir);
    if (this.hasUpdated) this.crear();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.detener();
    this.observador?.disconnect();
    this.removeEventListener('mouseenter', this.alEntrar);
    this.removeEventListener('mouseleave', this.alSalir);
    this.removeEventListener('focusin', this.alEntrar);
    this.removeEventListener('focusout', this.alSalir);
    this.embla?.destroy();
    this.embla = undefined;
  }

  protected override firstUpdated() {
    this.observador?.observe(this.ventana);
  }

  protected override updated(cambios: PropertyValues) {
    const opciones = ['ciclico', 'efecto', 'alinear', 'porPagina', 'sinArrastre'];
    if (!this.isConnected) return;
    if (!this.embla || opciones.some((o) => cambios.has(o))) this.crear();
    else if (cambios.has('porVista') || cambios.has('porVistaCelular') || cambios.has('celular')) this.embla.reInit();
    if (cambios.has('intervalo')) this.programar();
    if (cambios.has('indice')) this.centrarMiniatura();
  }

  override render() {
    const vista = this.efecto === 'desvanecer' ? 1 : this.vistaActual();
    const autoplay = this.intervalo > 0 && this.paginas > 1 && !this.reducido();
    const conMiniaturas = this.miniaturas && this.lista.length > 1;
    const conPestanas = this.pestanas && this.paginas > 1;
    return html`
      <section aria-roledescription="carrusel" aria-label=${this.etiqueta} style="--_por-vista: ${vista}">
        <div class="ventana" aria-live=${autoplay && !this.pausadoPorPersona ? 'off' : 'polite'}>
          <div class="pista">
            <slot @slotchange=${this.alCambiarDiapositivas}></slot>
          </div>
        </div>
        ${this.paginas > 1 ? this.flechas() : nothing}
        ${conPestanas ? this.barraPestanas(autoplay) : nothing}
        ${this.paginas > 1 && !conPestanas && (autoplay || !conMiniaturas)
          ? html`<div class="controles">
              ${autoplay
                ? html`<button class="pausa" aria-label=${this.pausadoPorPersona ? 'Reanudar' : 'Pausar'} @click=${this.alternarPausa}>
                    ${this.pausadoPorPersona ? iconoPlayerPlay : iconoPlayerPause}
                  </button>`
                : nothing}
              ${conMiniaturas ? nothing : this.puntos()}
            </div>`
          : nothing}
        ${conMiniaturas ? this.tira() : nothing}
      </section>
    `;
  }

  private flechas() {
    return html`<button class="flecha anterior" aria-label="Anterior" ?disabled=${!this.puedeAnterior} @click=${this.anterior}>
        ${iconoChevronLeft}
      </button>
      <button class="flecha siguiente" aria-label="Siguiente" ?disabled=${!this.puedeSiguiente} @click=${this.siguiente}>
        ${iconoChevronRight}
      </button>`;
  }

  private puntos() {
    return html`<div class="puntos">
      ${Array.from(
        { length: this.paginas },
        (_, i) => html`<button
          class="punto"
          aria-label="Ir a ${i + 1} de ${this.paginas}"
          aria-current=${i === this.indice}
          @click=${() => this.ir(i)}
        >
          <i></i>
        </button>`
      )}
    </div>`;
  }

  private barraPestanas(autoplay: boolean) {
    const actual = this.diapositivaDePagina(this.indice);
    return html`<div class="pestanas" style="--_duracion: ${this.intervalo}ms">
      ${autoplay
        ? html`<button class="pausa" aria-label=${this.pausadoPorPersona ? 'Reanudar' : 'Pausar'} @click=${this.alternarPausa}>
            ${this.pausadoPorPersona ? iconoPlayerPlay : iconoPlayerPause}
          </button>`
        : nothing}
      ${this.lista.map((d, i) => {
        const titulo = d.dataset.pestana || `${i + 1}`;
        return html`<button
          class="pestana ${i < actual ? 'vista' : ''}"
          aria-label="Ir a ${i + 1} de ${this.lista.length}: ${titulo}"
          aria-current=${i === actual}
          @click=${() => this.irADiapositiva(i)}
        >
          ${d.dataset.pestanaDetalle ? html`<small>${d.dataset.pestanaDetalle}</small>` : nothing}
          <span>${titulo}</span>
          ${i === actual ? keyed(`${this.indice}-${this.ciclo}`, html`<i class="avance"></i>`) : nothing}
        </button>`;
      })}
    </div>`;
  }

  private tira() {
    const actual = this.diapositivaDePagina(this.indice);
    return html`<div class="miniaturas">
      ${this.lista.map((d, i) => {
        const imagen = d.dataset.miniatura || d.getAttribute('imagen') || d.querySelector('img')?.currentSrc || d.querySelector('img')?.src;
        return html`<button
          class="miniatura"
          aria-label="Ir a ${i + 1} de ${this.lista.length}"
          aria-current=${i === actual}
          @click=${() => this.irADiapositiva(i)}
        >
          ${imagen ? html`<img src=${imagen} alt="" loading="lazy" draggable="false" />` : html`<span>${i + 1}</span>`}
        </button>`;
      })}
    </div>`;
  }

  /** Muestra la página `indice` (con `por-vista` 1, la diapositiva `indice`). */
  ir(indice: number) {
    if (!this.embla) return;
    const total = this.paginas;
    const nuevo = this.ciclico ? ((indice % total) + total) % total : Math.min(Math.max(0, indice), total - 1);
    this.embla.scrollTo(nuevo, this.reducido());
    this.programar();
  }

  private anterior = () => {
    this.embla?.scrollPrev(this.reducido());
    this.programar();
  };

  private siguiente = () => {
    this.embla?.scrollNext(this.reducido());
    this.programar();
  };

  private irADiapositiva(diapositiva: number) {
    if (!this.embla) return;
    const pagina = this.embla.internalEngine().slideRegistry.findIndex((grupo) => grupo.includes(diapositiva));
    this.ir(pagina < 0 ? diapositiva : pagina);
  }

  private diapositivaDePagina(pagina: number) {
    return this.embla?.internalEngine().slideRegistry[pagina]?.[0] ?? pagina;
  }

  private opciones(): EmblaOptionsType {
    return {
      container: this.pista,
      slides: this.lista,
      loop: this.ciclico,
      align: this.alinear === 'centro' ? 'center' : 'start',
      containScroll: this.ciclico || this.alinear === 'centro' ? false : 'trimSnaps',
      slidesToScroll: this.porPagina ? 'auto' : 1,
      watchDrag: !this.sinArrastre,
      duration: 28,
    };
  }

  private crear() {
    this.embla?.destroy();
    this.lista = this.diapositivas();
    this.etiquetar();
    this.embla = EmblaCarousel(this.ventana, this.opciones(), this.efecto === 'desvanecer' ? [Fade()] : []);
    this.embla
      .on('select', this.sincronizar)
      .on('reInit', this.sincronizar)
      .on('pointerDown', () => ((this.arrastrando = true), this.detener()))
      .on('pointerUp', () => ((this.arrastrando = false), this.programar()));
    this.sincronizar();
    this.programar();
  }

  private alCambiarDiapositivas() {
    if (!this.embla) return;
    this.lista = this.diapositivas();
    this.etiquetar();
    this.embla.reInit(this.opciones());
    this.programar();
  }

  private sincronizar = () => {
    const embla = this.embla;
    if (!embla) return;
    this.paginas = Math.max(1, embla.scrollSnapList().length);
    this.puedeAnterior = embla.canScrollPrev();
    this.puedeSiguiente = embla.canScrollNext();
    const indice = embla.selectedScrollSnap();
    if (indice !== this.indice) {
      this.indice = indice;
      emitir<DetalleCambioDiapositiva>(this, 'cambio-diapositiva', { indice });
    }
  };

  private diapositivas() {
    return ((this.renderRoot.querySelector('slot') as HTMLSlotElement | null)?.assignedElements() as HTMLElement[]) ?? [];
  }

  private etiquetar() {
    this.lista.forEach((d, i) => {
      d.setAttribute('role', 'group');
      d.setAttribute('aria-roledescription', 'diapositiva');
      if (!d.hasAttribute('aria-label') || d.dataset.lrEtiquetaAuto !== undefined) {
        d.setAttribute('aria-label', `${i + 1} de ${this.lista.length}`);
        d.dataset.lrEtiquetaAuto = '';
      }
    });
  }

  private centrarMiniatura() {
    const tira = this.tiraMiniaturas;
    const boton = tira?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!tira || !boton) return;
    const izquierda = boton.offsetLeft - tira.offsetLeft;
    if (izquierda < tira.scrollLeft || izquierda + boton.offsetWidth > tira.scrollLeft + tira.clientWidth) {
      tira.scrollTo({ left: izquierda - (tira.clientWidth - boton.offsetWidth) / 2, behavior: this.reducido() ? 'instant' : 'smooth' });
    }
  }

  private vistaActual() {
    return Math.max(1, this.celular ? this.porVistaCelular : this.porVista);
  }

  private alEntrar = () => {
    this.encima = true;
    this.detener();
  };

  private alSalir = () => {
    this.encima = false;
    this.programar();
  };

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
    if (!this.embla || !this.intervalo || this.encima || this.arrastrando || this.pausadoPorPersona || this.reducido() || this.paginas <= 1) return;
    this.ciclo++;
    this.toggleAttribute('data-corriendo', true);
    this.temporizador = setInterval(() => {
      if (this.embla?.canScrollNext()) this.embla.scrollNext();
      else this.embla?.scrollTo(0);
    }, this.intervalo);
  }

  private detener() {
    clearInterval(this.temporizador);
    this.removeAttribute('data-corriendo');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-carrusel': LrCarrusel;
  }
}
