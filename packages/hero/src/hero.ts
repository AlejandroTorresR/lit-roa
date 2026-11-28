import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, tokens } from '@lit-roa/base';
import '@lit-roa/carrusel';
import type { DetalleCambioDiapositiva } from '@lit-roa/carrusel';

export interface BotonHero {
  texto: string;
  href: string;
  /** `principal` (relleno, por omisión) o `secundario` (contorno). */
  variante?: 'principal' | 'secundario';
}

export interface AnuncioHero {
  /** Identificador libre que viaja en `clic-hero`. */
  id?: string;
  titulo: string;
  texto?: string;
  /** Texto chico arriba del título (por ejemplo "Anuncio"). */
  antetitulo?: string;
  /** Etiqueta resaltada arriba del título (por ejemplo la fecha de un evento). */
  etiqueta?: string;
  imagen?: string;
  /** Imagen para pantallas de hasta 640 px. */
  imagenCelular?: string;
  imagenAlt?: string;
  /** Texto del botón; sin él no hay botón. */
  boton?: string;
  href?: string;
}

export interface DetalleClicHero {
  /** `id` del anuncio; no viene en los botones de la bienvenida. */
  id?: string;
  href: string;
}

export type DisposicionHero = 'portada' | 'dividido' | 'escaparate';

/**
 * Carrusel principal de la página de inicio: siempre empieza con una
 * diapositiva de bienvenida (antetítulo, título, texto, logo y hasta dos
 * botones) y le siguen los anuncios. La portada de la tienda queda de fondo
 * fijo de todo el carrusel; sin portada, un degradado del color principal.
 *
 * Tres disposiciones:
 * - `portada` (por omisión): la portada a todo lo ancho; en los anuncios se
 *   tiñe del color principal y la imagen va en una tarjeta a la derecha. En
 *   celular los anuncios no muestran imagen.
 * - `dividido`: la portada desenfocada de marco, el texto en una tarjeta
 *   blanca y la imagen al lado (arriba en celular).
 * - `escaparate`: la portada desenfocada, la imagen nítida en una tarjeta y
 *   pestañas con el título de cada diapositiva y barra de avance.
 *
 * Con `ancho-completo` va de orilla a orilla (sin redondeo) y el contenido
 * queda alineado con el ancho del sitio; se combina con cualquier disposición.
 *
 * @fires clic-hero - Al tocar un botón. `detail`: `{ id, href }`. El sitio navega.
 * @cssprop --lr-hero-alto - Alto mínimo en escritorio (30rem; 34rem con `ancho-completo`).
 * @cssprop --lr-hero-ancho-contenido - Ancho del contenido con `ancho-completo` (1160px).
 * @cssprop --lr-hero-alto-celular - Alto mínimo en celular (32rem).
 * @cssprop --lr-hero-acento - Color de la etiqueta de los anuncios (#facc15).
 */
@customElement('lr-hero')
export class LrHero extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        --_oscuro: color-mix(in srgb, var(--_color-primario), #000 50%);
        --_acento: var(--lr-hero-acento, #facc15);
        --_alto: var(--lr-hero-alto, 30rem);
      }
      .marco {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        border-radius: var(--_radio);
        background: linear-gradient(135deg, var(--_oscuro), var(--_color-primario));
        color: #fff;
      }
      .fondo,
      .tinte,
      .tinte::before,
      .tinte::after {
        position: absolute;
        inset: 0;
        z-index: -1;
      }
      .fondo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      :host([disposicion='dividido']) .fondo,
      :host([disposicion='escaparate']) .fondo {
        inset: -3rem;
        filter: blur(32px) saturate(1.25);
      }
      .tinte::before,
      .tinte::after {
        content: '';
        transition: opacity 0.6s;
      }
      .tinte::after {
        opacity: 0;
      }
      .marco[data-activa='anuncio'] .tinte::before {
        opacity: 0;
      }
      .marco[data-activa='anuncio'] .tinte::after {
        opacity: 1;
      }
      /* Portada: velo oscuro del lado del texto en la bienvenida, color de la marca en los anuncios. */
      .tinte::before {
        background: linear-gradient(90deg, rgb(10 12 30 / 0.82) 0%, rgb(10 12 30 / 0.55) 45%, rgb(10 12 30 / 0) 80%);
      }
      .tinte::after {
        background: linear-gradient(
          105deg,
          color-mix(in srgb, var(--_oscuro) 94%, transparent) 0%,
          color-mix(in srgb, var(--_color-primario) 82%, transparent) 45%,
          color-mix(in srgb, var(--_oscuro) 50%, transparent) 100%
        );
      }
      :host([disposicion='dividido']) .tinte::before,
      :host([disposicion='dividido']) .tinte::after,
      :host([disposicion='escaparate']) .tinte::before,
      :host([disposicion='escaparate']) .tinte::after {
        background: rgb(10 12 30 / 0.45);
      }
      lr-carrusel {
        --lr-carrusel-radio: 0;
        --lr-carrusel-avance: var(--_acento);
        /* El carrusel pone el color de texto del sitio; aquí manda el del hero. */
        color: inherit;
      }

      /* ---- Diapositivas ---- */
      .diapositiva {
        position: relative;
        display: flex;
        min-height: var(--_alto);
        padding: clamp(1.5rem, 5vw, 4rem);
        padding-bottom: max(clamp(1.5rem, 5vw, 4rem), var(--lr-carrusel-reserva-abajo, 0px));
        gap: 3rem;
        align-items: center;
      }
      .texto {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
        max-width: 36rem;
        min-width: 0;
      }
      .antetitulo {
        font-size: 0.8125rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--_acento);
      }
      .etiqueta {
        display: inline-flex;
        padding: 0.375rem 0.75rem;
        border-radius: 999px;
        background: var(--_acento);
        color: #1f2937;
        font-size: 0.8125rem;
        font-weight: 700;
      }
      h2 {
        margin: 0;
        font-size: clamp(1.875rem, 4.5vw, 3.25rem);
        line-height: 1.06;
        font-weight: 800;
        letter-spacing: -0.02em;
        text-wrap: balance;
      }
      .anuncio h2 {
        font-size: clamp(1.75rem, 4vw, 2.875rem);
      }
      p {
        margin: 0;
        font-size: clamp(1rem, 1.8vw, 1.1875rem);
        line-height: 1.5;
        opacity: 0.92;
      }
      .botones {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-top: 0.5rem;
      }
      .boton {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 3rem;
        padding: 0 1.375rem;
        border-radius: calc(var(--_radio) / 1.5);
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
        border: 1.5px solid transparent;
      }
      .boton.secundario {
        background: transparent;
        color: #fff;
        border-color: rgb(255 255 255 / 0.85);
      }
      .anuncio .boton {
        background: #fff;
        color: #111827;
      }
      .boton:hover {
        filter: brightness(0.94);
      }
      .boton:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 3px;
      }
      .imagen {
        position: relative;
        flex: 1 1 0;
        align-self: stretch;
        min-width: 0;
        max-height: calc(var(--_alto) - 5rem);
        border-radius: calc(var(--_radio) * 1.25);
        overflow: hidden;
        box-shadow: 0 24px 60px rgb(0 0 0 / 0.4), 0 0 0 1px rgb(255 255 255 / 0.15);
      }
      .imagen img:not(.logo) {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .anuncio .texto {
        flex: 1 1 0;
      }
      .logo {
        width: 5.25rem;
        height: 5.25rem;
        border-radius: 1.25rem;
        object-fit: contain;
        background: #fff;
        box-shadow: 0 10px 30px rgb(0 0 0 / 0.3);
      }

      /* ---- Dividido ---- */
      :host([disposicion='dividido']) .diapositiva {
        padding: 1.75rem;
        padding-bottom: max(1.75rem, var(--lr-carrusel-reserva-abajo, 0px));
        gap: 1.5rem;
        align-items: stretch;
      }
      :host([disposicion='dividido']) .texto {
        flex: 1 1 0;
        max-width: none;
        justify-content: center;
        padding: clamp(1.5rem, 4vw, 3rem);
        border-radius: calc(var(--_radio) * 1.25);
        background: #fff;
        color: var(--_color-texto);
        box-shadow: 0 20px 50px rgb(0 0 0 / 0.3);
      }
      :host([disposicion='dividido']) .antetitulo {
        color: var(--_color-primario);
      }
      :host([disposicion='dividido']) p {
        color: var(--_color-texto-suave);
        opacity: 1;
      }
      :host([disposicion='dividido']) .boton.secundario {
        color: var(--_color-primario);
        border-color: var(--_color-primario);
      }
      :host([disposicion='dividido']) .anuncio .boton {
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
      }
      :host([disposicion='dividido']) .imagen {
        max-height: none;
        box-shadow: 0 20px 50px rgb(0 0 0 / 0.35);
      }
      :host([disposicion='dividido']) .imagen.sin-imagen {
        background: linear-gradient(135deg, var(--_oscuro), var(--_color-primario));
      }
      :host([disposicion='dividido']) .imagen .logo {
        position: absolute;
        left: 1.5rem;
        bottom: 1.5rem;
      }
      :host([disposicion='dividido']) .imagen.sin-imagen .logo {
        left: calc(50% - 2.625rem);
        bottom: calc(50% - 2.625rem);
      }

      /* ---- Escaparate ---- */
      :host([disposicion='escaparate']) .bienvenida {
        justify-content: center;
        text-align: center;
      }
      :host([disposicion='escaparate']) .bienvenida .texto {
        align-items: center;
        max-width: 40rem;
      }
      :host([disposicion='escaparate']) .bienvenida .botones {
        justify-content: center;
      }
      :host([disposicion='escaparate']) .bienvenida .boton.principal {
        background: #fff;
        color: #111827;
      }
      :host([disposicion='escaparate']) .imagen {
        flex: 0 1 46%;
        align-self: center;
        aspect-ratio: 3 / 2;
      }

      /* ---- Ancho completo ---- */
      :host([ancho-completo]) {
        --_alto: var(--lr-hero-alto, 34rem);
        --_lateral: max(0px, calc((100% - var(--lr-hero-ancho-contenido, 1160px)) / 2));
      }
      :host([ancho-completo]) .marco {
        border-radius: 0;
      }
      :host([ancho-completo]) lr-carrusel {
        --lr-carrusel-pestanas-relleno: var(--_lateral);
      }
      @media (min-width: 641px) {
        /* El contenido se alinea con el ancho del sitio; el fondo llega a las orillas. */
        :host([ancho-completo]) .diapositiva {
          padding-inline: max(clamp(1.5rem, 5vw, 4rem), calc(var(--_lateral) + 1rem));
        }
        :host([ancho-completo][disposicion='dividido']) .diapositiva {
          padding-inline: max(1.75rem, calc(var(--_lateral) + 1rem));
        }
      }

      @media (max-width: 640px) {
        :host {
          --_alto: var(--lr-hero-alto-celular, 32rem);
        }
        .diapositiva {
          flex-direction: column;
          justify-content: flex-end;
          align-items: stretch;
          gap: 1.25rem;
          padding: 1.5rem 1.375rem;
          padding-bottom: max(1.5rem, var(--lr-carrusel-reserva-abajo, 0px));
        }
        .tinte::before {
          background: linear-gradient(0deg, rgb(10 12 30 / 0.92) 0%, rgb(10 12 30 / 0.6) 45%, rgb(10 12 30 / 0.05) 85%);
        }
        .tinte::after {
          background: linear-gradient(
            0deg,
            color-mix(in srgb, var(--_oscuro) 96%, transparent) 0%,
            color-mix(in srgb, var(--_color-primario) 85%, transparent) 50%,
            color-mix(in srgb, var(--_oscuro) 55%, transparent) 100%
          );
        }
        .texto,
        .anuncio .texto {
          flex: none;
        }
        .botones {
          flex-direction: column;
          align-self: stretch;
        }
        .boton {
          width: 100%;
        }
        /* Portada: los anuncios no muestran imagen en celular. */
        :host(:not([disposicion])) .anuncio .imagen,
        :host([disposicion='portada']) .anuncio .imagen,
        :host([ocultar-imagen-celular]) .anuncio .imagen {
          display: none;
        }
        .imagen {
          flex: none;
          order: -1;
          height: 9.5rem;
          max-height: none;
        }
        :host([disposicion='escaparate']) .diapositiva {
          justify-content: center;
          text-align: center;
        }
        :host([disposicion='escaparate']) .texto {
          align-items: center;
          align-self: center;
        }
        :host([disposicion='escaparate']) .imagen {
          flex: none;
          aspect-ratio: auto;
          align-self: stretch;
        }
        :host([disposicion='dividido']) .diapositiva {
          gap: 0;
          padding: 0.875rem;
          padding-bottom: max(0.875rem, var(--lr-carrusel-reserva-abajo, 0px));
          justify-content: flex-start;
        }
        :host([disposicion='dividido']) .texto {
          flex: 1 0 auto;
          justify-content: flex-start;
          padding: 1.25rem;
        }
        :host([disposicion='dividido']) .anuncio:not(:has(.imagen)) .texto,
        :host([ocultar-imagen-celular][disposicion='dividido']) .anuncio .texto {
          justify-content: center;
        }
        :host([disposicion='dividido']) .imagen {
          height: 11rem;
          border-radius: calc(var(--_radio) * 1.25) calc(var(--_radio) * 1.25) 0 0;
          box-shadow: none;
        }
        :host([disposicion='dividido']) .imagen + .texto,
        :host([disposicion='dividido']) .texto:has(+ .imagen) {
          border-radius: 0 0 calc(var(--_radio) * 1.25) calc(var(--_radio) * 1.25);
        }
        :host([ocultar-imagen-celular][disposicion='dividido']) .anuncio .texto {
          border-radius: calc(var(--_radio) * 1.25);
        }
        :host([disposicion='dividido']) .imagen .logo {
          width: 4rem;
          height: 4rem;
          border-radius: 0.875rem;
          left: 1rem;
          bottom: 1rem;
        }
        :host([disposicion='dividido']) .imagen.sin-imagen .logo {
          left: calc(50% - 2rem);
          bottom: calc(50% - 2rem);
        }
      }
    `,
  ];

  /**
   * A todo lo ancho de la pantalla, sin esquinas redondeadas; el contenido se
   * alinea con `--lr-hero-ancho-contenido`. El sitio lo pone fuera de su contenedor.
   */
  @property({ type: Boolean, reflect: true, attribute: 'ancho-completo' }) anchoCompleto = false;

  @property({ reflect: true }) disposicion: DisposicionHero = 'portada';

  /** Portada de la tienda: fondo fijo de todo el carrusel. */
  @property() portada = '';

  /** Portada para pantallas de hasta 640 px. */
  @property({ attribute: 'portada-celular' }) portadaCelular = '';

  /** Logo de la tienda (bienvenida de `dividido` y `escaparate`). */
  @property() logo = '';

  @property({ attribute: 'logo-alt' }) logoAlt = '';

  @property() antetitulo = '';

  @property() titulo = '';

  @property() texto = '';

  /** Hasta dos botones de la bienvenida (por ejemplo Productos y Eventos). */
  @property({ attribute: false }) botones: BotonHero[] = [];

  @property({ attribute: false }) anuncios: AnuncioHero[] = [];

  /** Milisegundos entre diapositivas; `0` = no avanza solo. */
  @property({ type: Number }) intervalo = 7000;

  /** Oculta la imagen de los anuncios en celular también en `dividido` y `escaparate`. */
  @property({ type: Boolean, reflect: true, attribute: 'ocultar-imagen-celular' }) ocultarImagenCelular = false;

  @property() etiqueta = 'Inicio';

  @state() private activa = 0;

  override render() {
    const escaparate = this.disposicion === 'escaparate';
    return html`
      <div class="marco" data-activa=${this.activa === 0 ? 'bienvenida' : 'anuncio'}>
        ${this.portada
          ? html`<picture class="fondo" aria-hidden="true">
              ${this.portadaCelular ? html`<source media="(max-width: 640px)" srcset=${this.portadaCelular} />` : nothing}
              <img src=${this.portada} alt="" fetchpriority="high" />
            </picture>`
          : nothing}
        <div class="tinte" aria-hidden="true"></div>
        <lr-carrusel
          etiqueta=${this.etiqueta}
          intervalo=${this.intervalo}
          ?puntos-encima=${!escaparate}
          ?pestanas=${escaparate}
          efecto=${escaparate ? 'desvanecer' : 'deslizar'}
          @cambio-diapositiva=${this.alCambiar}
        >
          ${this.bienvenida()} ${this.anuncios.map((a) => this.anuncio(a))}
        </lr-carrusel>
      </div>
    `;
  }

  private bienvenida() {
    const dividido = this.disposicion === 'dividido';
    const logo = this.logo ? html`<img class="logo" src=${this.logo} alt=${this.logoAlt} />` : nothing;
    const botones = this.botones.slice(0, 2);
    return html`<article class="diapositiva bienvenida" data-pestana=${this.titulo || 'Bienvenida'} data-pestana-detalle="Inicio">
      <div class="texto">
        ${this.disposicion === 'escaparate' ? logo : nothing}
        ${this.antetitulo ? html`<span class="antetitulo">${this.antetitulo}</span>` : nothing}
        ${this.titulo ? html`<h2>${this.titulo}</h2>` : nothing}
        ${this.texto ? html`<p>${this.texto}</p>` : nothing}
        ${botones.length
          ? html`<div class="botones">
              ${botones.map(
                (b, i) => html`<a
                  class="boton ${b.variante ?? (i === 0 ? 'principal' : 'secundario')}"
                  href=${b.href}
                  @click=${(e: MouseEvent) => this.alClic(e, b.href)}
                  >${b.texto}</a
                >`
              )}
            </div>`
          : nothing}
      </div>
      ${dividido
        ? html`<div class="imagen ${this.portada ? '' : 'sin-imagen'}">
            ${this.portada ? html`<img src=${this.portadaCelular || this.portada} alt="" />` : nothing} ${logo}
          </div>`
        : nothing}
    </article>`;
  }

  private anuncio(a: AnuncioHero) {
    return html`<article class="diapositiva anuncio" data-pestana=${a.titulo} data-pestana-detalle=${a.etiqueta || a.antetitulo || 'Anuncio'}>
      <div class="texto">
        ${a.etiqueta ? html`<span class="etiqueta">${a.etiqueta}</span>` : nothing}
        ${a.antetitulo ? html`<span class="antetitulo">${a.antetitulo}</span>` : nothing}
        <h2>${a.titulo}</h2>
        ${a.texto ? html`<p>${a.texto}</p>` : nothing}
        ${a.boton && a.href
          ? html`<div class="botones">
              <a class="boton" href=${a.href} @click=${(e: MouseEvent) => this.alClic(e, a.href!, a.id)}>${a.boton}</a>
            </div>`
          : nothing}
      </div>
      ${a.imagen
        ? html`<div class="imagen">
            <picture>
              ${a.imagenCelular ? html`<source media="(max-width: 640px)" srcset=${a.imagenCelular} />` : nothing}
              <img src=${a.imagen} alt=${a.imagenAlt ?? ''} loading="lazy" />
            </picture>
          </div>`
        : nothing}
    </article>`;
  }

  private alCambiar(evento: CustomEvent<DetalleCambioDiapositiva>) {
    evento.stopPropagation();
    this.activa = evento.detail.indice;
  }

  private alClic(evento: MouseEvent, href: string, id?: string) {
    if (evento.ctrlKey || evento.metaKey) return;
    evento.preventDefault();
    emitir<DetalleClicHero>(this, 'clic-hero', { id, href });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-hero': LrHero;
  }
}
