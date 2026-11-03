import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { estilosBase, tokens } from '@lit-roa/base';

export interface Marca {
  /** URL del logo. */
  src: string;
  /** Nombre de la marca (texto alternativo). */
  alt: string;
  /** Liga opcional al hacer clic. */
  href?: string;
}

/**
 * Cinta de logos que se mueve sin parar y en ciclo infinito (solo CSS, sin
 * librerías). Se pausa con el mouse encima o al enfocar una liga; si la
 * persona prefiere menos movimiento, los logos se muestran quietos y en
 * varias filas.
 *
 * Recibe las marcas como arreglo: `.marcas=${[{ src, alt, href }]}` o, en
 * HTML, `marcas='[{"src":"…","alt":"…"}]'`.
 */
@customElement('lr-marcas')
export class LrMarcas extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        min-width: 0;
        --_alto: var(--lr-marcas-alto, 3rem);
        --_espacio: var(--lr-marcas-espacio, 3rem);
        --_borde: var(--lr-marcas-borde, 4rem);
      }
      .ventana {
        overflow: hidden;
        contain: inline-size;
        -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--_borde), #000 calc(100% - var(--_borde)), transparent);
        mask-image: linear-gradient(to right, transparent, #000 var(--_borde), #000 calc(100% - var(--_borde)), transparent);
      }
      .cinta {
        display: flex;
        width: max-content;
        animation: avanzar var(--_duracion, 30s) linear infinite;
      }
      :host([direccion='derecha']) .cinta {
        animation-direction: reverse;
      }
      .ventana:hover .cinta,
      .ventana:focus-within .cinta,
      :host([pausado]) .cinta {
        animation-play-state: paused;
      }
      @keyframes avanzar {
        to {
          transform: translateX(calc(-1 * var(--_ancho-grupo, 50%)));
        }
      }
      ul {
        display: flex;
        align-items: center;
        gap: var(--_espacio);
        padding: 0 var(--_espacio) 0 0;
        margin: 0;
        list-style: none;
        flex: none;
      }
      li {
        flex: none;
        display: flex;
        align-items: center;
      }
      a {
        display: flex;
        border-radius: 4px;
      }
      a:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 4px;
      }
      img {
        display: block;
        height: var(--_alto);
        width: auto;
        max-width: var(--lr-marcas-ancho-max, 10rem);
        object-fit: contain;
        user-select: none;
        -webkit-user-drag: none;
      }
      :host([gris]) img {
        filter: grayscale(1);
        opacity: 0.7;
        transition: filter 0.2s, opacity 0.2s;
      }
      :host([gris]) li:hover img,
      :host([gris]) a:focus-visible img {
        filter: none;
        opacity: 1;
      }
      /* Menos movimiento: quietos, centrados y en varias filas. */
      @media (prefers-reduced-motion: reduce) {
        .ventana {
          -webkit-mask-image: none;
          mask-image: none;
        }
        .cinta {
          display: block;
          animation: none;
          width: auto;
        }
        ul {
          flex-wrap: wrap;
          justify-content: center;
          padding: 0;
          row-gap: 1.5rem;
        }
        .copia {
          display: none;
        }
      }
    `,
  ];

  /** Las marcas a mostrar. */
  @property({ type: Array }) marcas: Marca[] = [];

  /** Velocidad en píxeles por segundo. */
  @property({ type: Number }) velocidad = 40;

  /** Hacia dónde se mueve: `izquierda` (por omisión) o `derecha`. */
  @property({ reflect: true }) direccion: 'izquierda' | 'derecha' = 'izquierda';

  /** Logos en gris; se colorean al pasar el mouse. */
  @property({ type: Boolean, reflect: true }) gris = false;

  /** Detiene el movimiento. */
  @property({ type: Boolean, reflect: true }) pausado = false;

  @property() etiqueta = 'Marcas';

  /** Copias extra de la lista para que la cinta nunca quede con hueco. */
  @state() private copias = 1;

  @query('.ventana') private ventana?: HTMLElement;
  @query('ul') private grupo?: HTMLElement;

  private observador = new ResizeObserver(() => this.medir());

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.observador.disconnect();
  }

  override connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) this.observar();
  }

  protected override firstUpdated() {
    this.observar();
  }

  protected override updated(cambios: Map<string, unknown>) {
    if (cambios.has('marcas') || cambios.has('velocidad')) this.medir();
  }

  override render() {
    if (!this.marcas.length) return nothing;
    return html`<section class="ventana" aria-label=${this.etiqueta}>
      <div class="cinta">
        ${this.lista(false)} ${Array.from({ length: this.copias }, () => this.lista(true))}
      </div>
    </section>`;
  }

  /** Una vuelta de logos; las copias solo son decorativas. */
  private lista(copia: boolean) {
    return html`<ul class=${copia ? 'copia' : ''} aria-hidden=${copia ? 'true' : nothing}>
      ${this.marcas.map(
        (m) =>
          html`<li>
            ${m.href
              ? html`<a href=${m.href} tabindex=${copia ? '-1' : nothing}><img src=${m.src} alt=${copia ? '' : m.alt} draggable="false" /></a>`
              : html`<img src=${m.src} alt=${copia ? '' : m.alt} draggable="false" />`}
          </li>`
      )}
    </ul>`;
  }

  private observar() {
    if (this.ventana) this.observador.observe(this.ventana);
    if (this.grupo) this.observador.observe(this.grupo);
  }

  /** Ajusta cuántas copias hacen falta y la duración según el ancho de una vuelta. */
  private medir() {
    const grupo = this.grupo;
    const ventana = this.ventana;
    if (!grupo || !ventana) return;
    this.observar();
    const ancho = grupo.getBoundingClientRect().width;
    if (!ancho) return;
    const copias = Math.max(1, Math.ceil(ventana.clientWidth / ancho));
    if (copias !== this.copias) this.copias = copias;
    this.style.setProperty('--_ancho-grupo', `${ancho}px`);
    this.style.setProperty('--_duracion', `${ancho / Math.max(1, this.velocidad)}s`);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-marcas': LrMarcas;
  }
}
