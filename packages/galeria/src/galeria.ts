import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronLeft, iconoChevronRight, iconoPhoto, iconoX, iconoZoomIn, tokens } from '@lit-roa/base';

export interface ImagenGaleria {
  src: string;
  alt?: string;
  /** Versión grande para el zoom y la vista completa (por omisión `src`). */
  grande?: string;
}

export interface DetalleCambioImagen {
  indice: number;
}

/**
 * Galería de imágenes para la página de producto: imagen principal con
 * flechas, miniaturas, zoom al pasar el mouse y vista a pantalla completa
 * al tocarla. En celular se desliza con el dedo y muestra puntos.
 *
 * @fires cambio-imagen - `detail`: `{ indice }`.
 */
@customElement('lr-galeria')
export class LrGaleria extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .principal {
        position: relative;
        border-radius: var(--_radio);
        background: var(--lr-galeria-fondo, #f3f4f6);
        overflow: hidden;
      }
      .pista {
        display: flex;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        aspect-ratio: var(--lr-galeria-proporcion, 1);
      }
      .pista::-webkit-scrollbar {
        display: none;
      }
      .diapositiva {
        flex: 0 0 100%;
        scroll-snap-align: center;
        overflow: hidden;
        cursor: zoom-in;
      }
      .diapositiva img {
        width: 100%;
        height: 100%;
        object-fit: var(--lr-galeria-ajuste, cover);
        display: block;
        transition: transform 0.15s;
        user-select: none;
        -webkit-user-drag: none;
      }
      .sin-imagen {
        display: grid;
        place-items: center;
        aspect-ratio: var(--lr-galeria-proporcion, 1);
        color: #9ca3af;
        font-size: 3rem;
      }
      .flecha,
      .zoom {
        all: unset;
        position: absolute;
        display: grid;
        place-items: center;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 999px;
        background: rgb(255 255 255 / 0.9);
        color: #111827;
        font-size: 1.25rem;
        box-shadow: 0 2px 8px rgb(0 0 0 / 0.15);
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.15s;
      }
      .principal:hover .flecha,
      .principal:hover .zoom,
      .flecha:focus-visible,
      .zoom:focus-visible {
        opacity: 1;
      }
      .flecha:focus-visible,
      .zoom:focus-visible,
      .miniatura:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .flecha:disabled {
        display: none;
      }
      .anterior {
        left: 0.75rem;
        top: calc(50% - 1.25rem);
      }
      .siguiente {
        right: 0.75rem;
        top: calc(50% - 1.25rem);
      }
      .zoom {
        right: 0.75rem;
        bottom: 0.75rem;
      }
      .puntos {
        position: absolute;
        bottom: 0.75rem;
        left: 0;
        right: 0;
        display: none;
        justify-content: center;
        gap: 0.375rem;
      }
      .puntos i {
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 999px;
        background: rgb(255 255 255 / 0.7);
        box-shadow: 0 0 2px rgb(0 0 0 / 0.4);
        transition: width 0.2s;
      }
      .puntos i.activo {
        width: 1.25rem;
        background: #fff;
      }
      .miniaturas {
        display: flex;
        gap: 0.5rem;
        margin-top: 0.75rem;
        overflow-x: auto;
        scrollbar-width: thin;
        padding: 2px;
      }
      .miniatura {
        all: unset;
        flex: 0 0 var(--lr-galeria-miniatura, 4.5rem);
        aspect-ratio: 1;
        border-radius: calc(var(--_radio) / 1.5);
        overflow: hidden;
        background: #f3f4f6;
        border: 2px solid transparent;
        cursor: pointer;
        opacity: 0.7;
      }
      .miniatura[aria-current='true'] {
        border-color: var(--_color-primario);
        opacity: 1;
      }
      .miniatura img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      @container (max-width: 520px) {
        .miniaturas,
        .flecha,
        .zoom {
          display: none;
        }
        .puntos {
          display: flex;
        }
        .principal {
          border-radius: 0;
        }
      }
      @media (hover: none) {
        .flecha,
        .zoom {
          opacity: 1;
        }
      }

      dialog {
        width: 100vw;
        max-width: 100vw;
        height: 100dvh;
        max-height: 100dvh;
        margin: 0;
        padding: 0;
        border: 0;
        background: rgb(0 0 0 / 0.94);
        color: #fff;
      }
      dialog[open] {
        display: grid;
        place-items: center;
      }
      dialog img {
        max-width: 100vw;
        max-height: 100dvh;
        object-fit: contain;
      }
      dialog .flecha,
      dialog .cerrar {
        opacity: 1;
        position: fixed;
      }
      dialog .cerrar {
        all: unset;
        position: fixed;
        top: 1rem;
        right: 1rem;
        display: grid;
        place-items: center;
        width: 2.75rem;
        height: 2.75rem;
        border-radius: 999px;
        background: rgb(255 255 255 / 0.15);
        font-size: 1.5rem;
        cursor: pointer;
      }
      dialog .contador {
        position: fixed;
        bottom: 1rem;
        left: 0;
        right: 0;
        text-align: center;
        font-size: 0.875rem;
        opacity: 0.8;
      }
    `,
  ];

  /** Imágenes. Como atributo, en JSON. */
  @property({ type: Array }) imagenes: ImagenGaleria[] = [];

  /** Índice de la imagen visible. */
  @property({ type: Number }) indice = 0;

  /** Sin zoom al pasar el mouse. */
  @property({ type: Boolean, attribute: 'sin-zoom' }) sinZoom = false;

  /** Texto alternativo cuando la imagen no trae `alt` (ej. el nombre del producto). */
  @property() nombre = '';

  @state() private completa = false;

  @query('.pista') private pista?: HTMLElement;

  @query('dialog') private dialogo?: HTMLDialogElement;

  private desplazandoPorCodigo = false;

  override render() {
    const total = this.imagenes.length;
    if (!total) return html`<div class="principal"><div class="sin-imagen">${iconoPhoto}</div></div>`;
    const actual = Math.min(this.indice, total - 1);
    const alt = (img: ImagenGaleria, i: number) => img.alt || `${this.nombre || 'Imagen'} ${i + 1} de ${total}`;

    return html`
      <div class="principal" role="region" aria-roledescription="carrusel" aria-label=${this.nombre || 'Galería de imágenes'} @keydown=${this.alTeclear}>
        <div class="pista" @scroll=${this.alDesplazar}>
          ${this.imagenes.map(
            (img, i) => html`<div
              class="diapositiva"
              aria-hidden=${i !== actual}
              @click=${() => this.abrirCompleta()}
              @mousemove=${this.alMover}
              @mouseleave=${this.alSalir}
            >
              <img src=${img.src} alt=${alt(img, i)} loading=${i === 0 ? 'eager' : 'lazy'} draggable="false" />
            </div>`,
          )}
        </div>
        ${total > 1
          ? html`<button class="flecha anterior" aria-label="Imagen anterior" ?disabled=${actual === 0} @click=${() => this.ir(actual - 1)}>
                ${iconoChevronLeft}
              </button>
              <button class="flecha siguiente" aria-label="Imagen siguiente" ?disabled=${actual === total - 1} @click=${() => this.ir(actual + 1)}>
                ${iconoChevronRight}
              </button>
              <div class="puntos" aria-hidden="true">${this.imagenes.map((_, i) => html`<i class=${i === actual ? 'activo' : ''}></i>`)}</div>`
          : nothing}
        <button class="zoom" aria-label="Ver imagen completa" @click=${() => this.abrirCompleta()}>${iconoZoomIn}</button>
      </div>
      ${total > 1
        ? html`<div class="miniaturas" role="group" aria-label="Miniaturas">
            ${this.imagenes.map(
              (img, i) => html`<button class="miniatura" aria-label="Ver ${alt(img, i)}" aria-current=${i === actual} @click=${() => this.ir(i)}>
                <img src=${img.src} alt="" loading="lazy" />
              </button>`,
            )}
          </div>`
        : nothing}
      <dialog aria-label="Imagen completa" @close=${() => (this.completa = false)} @keydown=${this.alTeclear}>
        ${this.completa
          ? html`<img src=${this.imagenes[actual].grande || this.imagenes[actual].src} alt=${alt(this.imagenes[actual], actual)} />
              <button class="cerrar" aria-label="Cerrar" @click=${() => this.dialogo?.close()}>${iconoX}</button>
              ${total > 1
                ? html`<button class="flecha anterior" aria-label="Imagen anterior" ?disabled=${actual === 0} @click=${() => this.ir(actual - 1)}>
                      ${iconoChevronLeft}
                    </button>
                    <button class="flecha siguiente" aria-label="Imagen siguiente" ?disabled=${actual === total - 1} @click=${() => this.ir(actual + 1)}>
                      ${iconoChevronRight}
                    </button>
                    <span class="contador">${actual + 1} / ${total}</span>`
                : nothing}`
          : nothing}
      </dialog>
    `;
  }

  protected override updated(cambios: PropertyValues<this>) {
    if (cambios.has('indice') && this.pista) {
      const destino = this.indice * this.pista.clientWidth;
      if (Math.abs(this.pista.scrollLeft - destino) > 2) {
        this.desplazandoPorCodigo = true;
        const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && cambios.get('indice') !== undefined;
        this.pista.scrollTo({ left: destino, behavior: suave ? 'smooth' : 'instant' });
        setTimeout(() => (this.desplazandoPorCodigo = false), 400);
      }
    }
  }

  /** Muestra la imagen `indice`. */
  ir(indice: number) {
    const nuevo = Math.min(Math.max(0, indice), this.imagenes.length - 1);
    if (nuevo === this.indice) return;
    this.indice = nuevo;
    emitir<DetalleCambioImagen>(this, 'cambio-imagen', { indice: nuevo });
  }

  private abrirCompleta() {
    this.completa = true;
    this.updateComplete.then(() => this.dialogo?.showModal());
  }

  private alDesplazar() {
    if (this.desplazandoPorCodigo || !this.pista) return;
    const i = Math.round(this.pista.scrollLeft / this.pista.clientWidth);
    if (i !== this.indice) this.ir(i);
  }

  private alTeclear(evento: KeyboardEvent) {
    if (evento.key === 'ArrowLeft') this.ir(this.indice - 1);
    else if (evento.key === 'ArrowRight') this.ir(this.indice + 1);
  }

  private alMover(evento: MouseEvent) {
    if (this.sinZoom || !window.matchMedia('(hover: hover)').matches) return;
    const caja = (evento.currentTarget as HTMLElement).getBoundingClientRect();
    const img = (evento.currentTarget as HTMLElement).querySelector('img')!;
    const x = ((evento.clientX - caja.left) / caja.width) * 100;
    const y = ((evento.clientY - caja.top) / caja.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = 'scale(2)';
  }

  private alSalir(evento: MouseEvent) {
    const img = (evento.currentTarget as HTMLElement).querySelector('img')!;
    img.style.transform = '';
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-galeria': LrGaleria;
  }
}
