import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, tokens } from '@lit-roa/base';

export interface DetalleClicBanner {
  id?: string;
  href?: string;
}

/**
 * Banner principal (hero): imagen de fondo (con versión para celular),
 * título, texto y botón. Sirve solo o como diapositiva de `<lr-carrusel>`.
 *
 * @fires clic-banner - Al tocar el botón. `detail`: `{ id, href }`. El sitio navega.
 * @slot - Contenido extra debajo del texto (reemplaza el botón si no hay `boton`).
 */
@customElement('lr-banner')
export class LrBanner extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        position: relative;
        min-height: var(--lr-banner-alto, 26rem);
        border-radius: var(--lr-banner-radio, var(--_radio));
        overflow: hidden;
        background: var(--lr-banner-fondo, #1f2937);
        color: #fff;
        isolation: isolate;
      }
      picture,
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: -2;
      }
      .velo {
        position: absolute;
        inset: 0;
        z-index: -1;
        background: var(
          --lr-banner-velo,
          linear-gradient(90deg, rgb(0 0 0 / 0.6) 0%, rgb(0 0 0 / 0.25) 55%, rgb(0 0 0 / 0) 100%)
        );
      }
      :host([alineacion='centro']) .velo {
        background: var(--lr-banner-velo, rgb(0 0 0 / 0.4));
      }
      .contenido {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1rem;
        min-height: inherit;
        max-width: var(--lr-banner-ancho-texto, 36rem);
        padding: clamp(1.5rem, 5vw, 4rem);
        padding-bottom: var(--lr-banner-relleno-abajo, clamp(1.5rem, 5vw, 4rem));
      }
      :host([alineacion='centro']) .contenido {
        margin: 0 auto;
        align-items: center;
        text-align: center;
      }
      :host([alineacion='derecha']) .contenido {
        margin-left: auto;
        align-items: flex-end;
        text-align: right;
      }
      .antetitulo {
        font-size: 0.8125rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        opacity: 0.9;
      }
      h2 {
        margin: 0;
        font-size: clamp(1.75rem, 4.5vw, 3rem);
        line-height: 1.1;
        font-weight: 800;
      }
      p {
        margin: 0;
        font-size: clamp(1rem, 2vw, 1.125rem);
        line-height: 1.5;
        opacity: 0.92;
      }
      a {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        height: 3rem;
        padding: 0 1.5rem;
        margin-top: 0.5rem;
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
        font-weight: 700;
        text-decoration: none;
      }
      :host([alineacion='centro']) a {
        align-self: center;
      }
      :host([alineacion='derecha']) a {
        align-self: flex-end;
      }
      a:hover {
        filter: brightness(0.92);
      }
      a:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 3px;
      }
      @media (max-width: 640px) {
        :host {
          min-height: var(--lr-banner-alto-celular, 22rem);
        }
        .contenido {
          justify-content: flex-end;
        }
        .velo {
          background: var(--lr-banner-velo, linear-gradient(0deg, rgb(0 0 0 / 0.7) 0%, rgb(0 0 0 / 0.1) 70%));
        }
      }
    `,
  ];

  @property() imagen = '';

  /** Imagen para pantallas de hasta 640 px (vertical, por ejemplo). */
  @property({ attribute: 'imagen-celular' }) imagenCelular = '';

  /** Texto alternativo de la imagen; vacío si es decorativa. */
  @property({ attribute: 'imagen-alt' }) imagenAlt = '';

  @property() antetitulo = '';

  @property() titulo = '';

  @property() texto = '';

  /** Texto del botón. */
  @property() boton = '';

  /** Liga del botón (viaja en el evento; el sitio navega). */
  @property() href = '';

  /** Identificador libre que viaja en `clic-banner`. */
  @property({ attribute: 'id-banner' }) idBanner = '';

  @property({ reflect: true }) alineacion: 'izquierda' | 'centro' | 'derecha' = 'izquierda';

  /** Carga la imagen de inmediato (úsalo en el primer banner de la página). */
  @property({ type: Boolean }) prioritario = false;

  override render() {
    return html`
      ${this.imagen
        ? html`<picture>
            ${this.imagenCelular ? html`<source media="(max-width: 640px)" srcset=${this.imagenCelular} />` : nothing}
            <img
              src=${this.imagen}
              alt=${this.imagenAlt}
              loading=${this.prioritario ? 'eager' : 'lazy'}
              fetchpriority=${this.prioritario ? 'high' : 'auto'}
            />
          </picture>`
        : nothing}
      <div class="velo"></div>
      <div class="contenido" part="contenido">
        ${this.antetitulo ? html`<span class="antetitulo">${this.antetitulo}</span>` : nothing}
        ${this.titulo ? html`<h2>${this.titulo}</h2>` : nothing}
        ${this.texto ? html`<p>${this.texto}</p>` : nothing}
        <slot></slot>
        ${this.boton ? html`<a href=${this.href || '#'} part="boton" @click=${this.alClic}>${this.boton}</a>` : nothing}
      </div>
    `;
  }

  private alClic(evento: MouseEvent) {
    if (this.href && (evento.ctrlKey || evento.metaKey)) return;
    evento.preventDefault();
    emitir<DetalleClicBanner>(this, 'clic-banner', { id: this.idBanner || undefined, href: this.href || undefined });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-banner': LrBanner;
  }
}
