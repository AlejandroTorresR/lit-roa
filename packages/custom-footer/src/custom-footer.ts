import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { logoMercadoPago } from './mercado-pago-logo.js';
import {
  emitir,
  estilosBase,
  iconoBrandFacebook,
  iconoBrandInstagram,
  iconoBrandLinkedin,
  iconoBrandPinterest,
  iconoBrandTelegram,
  iconoBrandTiktok,
  iconoBrandWhatsapp,
  iconoBrandX,
  iconoBrandYoutube,
  iconoChevronDown,
  iconoClock,
  iconoMail,
  iconoMapPin,
  iconoPhone,
  tokens,
} from '@lit-roa/base';

export interface EnlaceFooter {
  texto: string;
  /** URL de referencia; viaja en el evento, el componente no navega. */
  href?: string;
  /** Identificador libre para que el sitio sepa qué hacer (ej. "terminos"). */
  id?: string;
}

export interface GrupoFooter {
  titulo: string;
  enlaces: EnlaceFooter[];
}

export type RedSocial =
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'whatsapp'
  | 'youtube'
  | 'x'
  | 'linkedin'
  | 'pinterest'
  | 'telegram';

export interface RedFooter {
  red: RedSocial;
  url: string;
  /** Texto accesible; por omisión el nombre de la red. */
  etiqueta?: string;
}

export interface ContactoFooter {
  direccion?: string;
  telefono?: string;
  correo?: string;
  horario?: string;
}

export type MetodoPago = 'visa' | 'mastercard' | 'amex' | 'mercado-pago';

export interface DetalleClicEnlace {
  enlace: EnlaceFooter;
  /** Título del grupo; `undefined` cuando es el logo. */
  grupo?: string;
}

const iconosRedes: Record<RedSocial, { icono: TemplateResult; nombre: string }> = {
  facebook: { icono: iconoBrandFacebook, nombre: 'Facebook' },
  instagram: { icono: iconoBrandInstagram, nombre: 'Instagram' },
  tiktok: { icono: iconoBrandTiktok, nombre: 'TikTok' },
  whatsapp: { icono: iconoBrandWhatsapp, nombre: 'WhatsApp' },
  youtube: { icono: iconoBrandYoutube, nombre: 'YouTube' },
  x: { icono: iconoBrandX, nombre: 'X' },
  linkedin: { icono: iconoBrandLinkedin, nombre: 'LinkedIn' },
  pinterest: { icono: iconoBrandPinterest, nombre: 'Pinterest' },
  telegram: { icono: iconoBrandTelegram, nombre: 'Telegram' },
};

const metodosPago: Record<MetodoPago, { nombre: string; contenido: TemplateResult }> = {
  visa: { nombre: 'Visa', contenido: html`VISA` },
  mastercard: { nombre: 'Mastercard', contenido: html`<i></i><i></i>` },
  amex: { nombre: 'American Express', contenido: html`AMEX` },
  'mercado-pago': { nombre: 'Mercado Pago', contenido: html`<img src=${logoMercadoPago} alt="" />` },
};

/**
 * Ancho de la ventana (px) desde el cual el footer pasa a una columna con
 * acordeones. Se mide con media query, como el CSS: incluye la barra de
 * desplazamiento (medir el componente la restaba y el cambio llegaba ~15 px tarde).
 */
const ANCHO_ESTRECHO = 700;
const CONSULTA_ESTRECHO = `(max-width: ${ANCHO_ESTRECHO}px)`;

/**
 * Footer genérico y responsive.
 *
 * Los enlaces no navegan: lanzan `clic-enlace` para que el sitio decida si
 * cambia de ruta o abre una modal. Ctrl/Cmd + clic sí abre el `href` en otra
 * pestaña. Las redes sociales sí son ligas normales (se abren en otra pestaña).
 *
 * @fires clic-enlace - Al tocar un enlace o el logo. `detail`: `{ enlace, grupo }`.
 * @slot boletin - Franja superior, por ejemplo un formulario de novedades.
 * @slot extra - Al final de la columna de contacto, por ejemplo horarios especiales.
 * @slot pie - En la barra inferior, junto al ©.
 */
@customElement('lr-custom-footer')
export class LrCustomFooter extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        --_f-fondo: var(--lr-footer-fondo, #1c1917);
        --_f-fondo-alterno: var(--lr-footer-fondo-alterno, rgb(255 255 255 / 0.04));
        --_f-texto: var(--lr-footer-texto, #e7e5e4);
        --_f-titulos: var(--lr-footer-titulos, #ffffff);
        --_f-texto-suave: var(--lr-footer-texto-suave, #a8a29e);
        --_f-borde: var(--lr-footer-borde, #3a3431);
        --_f-ancho: var(--lr-footer-ancho-maximo, 1160px);
      }
      footer {
        background: var(--_f-fondo);
        color: var(--_f-texto);
        font-size: 0.875rem;
      }
      .cont {
        max-width: var(--_f-ancho);
        margin: 0 auto;
        padding: 3rem 2rem 0;
      }
      a {
        color: inherit;
      }
      a:focus-visible,
      button:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
        border-radius: 4px;
      }
      svg {
        flex: none;
      }

      .boletin {
        margin-bottom: 2.75rem;
      }
      .boletin[hidden] {
        display: none;
      }

      .rejilla {
        display: grid;
        /* Contacto con mínimo fijo: un correo largo se parte en vez de ensanchar */
        grid-template-columns: 1.5fr repeat(var(--_grupos, 3), 1fr) minmax(9rem, 1.3fr);
        gap: 2rem;
      }

      .logo {
        display: inline-flex;
        align-items: center;
        gap: 0.625rem;
        font-size: 1.375rem;
        font-weight: 600;
        color: var(--_f-titulos);
        text-decoration: none;
      }
      .logo img {
        display: block;
        max-height: var(--lr-footer-alto-logo, 44px);
        max-width: 200px;
        object-fit: contain;
      }
      .descripcion {
        color: var(--_f-texto-suave);
        line-height: 1.6;
        margin: 1rem 0 1.25rem;
        max-width: 300px;
      }
      .redes {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .redes a {
        display: grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border-radius: 999px;
        border: 1px solid var(--_f-borde);
        font-size: 1.25rem;
        transition: background 0.15s, border-color 0.15s;
      }
      .redes a:hover {
        background: var(--_color-primario);
        border-color: var(--_color-primario);
        color: var(--_color-sobre-primario);
      }

      .titulo {
        margin: 0 0 0.875rem;
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--_f-titulos);
      }
      .titulo button {
        all: unset;
        box-sizing: border-box;
        display: flex;
        width: 100%;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0.125rem;
        cursor: pointer;
      }
      .titulo button svg {
        color: var(--_f-texto-suave);
        font-size: 1.125rem;
        transition: transform 0.2s;
      }
      .titulo button[aria-expanded='true'] svg {
        transform: rotate(180deg);
      }
      .enlaces {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.625rem;
      }
      .enlaces a {
        color: var(--_f-texto-suave);
        text-decoration: none;
      }
      .enlaces a:hover {
        color: var(--_f-texto);
        text-decoration: underline;
        text-underline-offset: 3px;
      }

      .dato {
        display: flex;
        gap: 0.625rem;
        color: var(--_f-texto-suave);
        margin: 0 0 0.75rem;
        line-height: 1.45;
        font-style: normal;
      }
      .dato svg {
        color: var(--_color-primario);
        font-size: 1.125rem;
        margin-top: 1px;
      }
      .dato > span,
      .dato > a {
        min-width: 0;
        /* Correos y direcciones largas parten la línea en vez de desbordar */
        overflow-wrap: anywhere;
      }
      .dato a {
        text-decoration: none;
      }
      .dato a:hover {
        text-decoration: underline;
      }

      .pie {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
        border-top: 1px solid var(--_f-borde);
        margin-top: 2.75rem;
        padding: 1.375rem 0 1.625rem;
        color: var(--_f-texto-suave);
        font-size: 0.8125rem;
      }
      .derechos {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem 1rem;
        align-items: center;
      }
      .pagos {
        display: flex;
        gap: 0.375rem;
        flex-wrap: wrap;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .pago {
        height: 26px;
        min-width: 44px;
        padding: 0 0.5rem;
        border-radius: 5px;
        background: #fff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 0.6875rem;
      }
      .pago.visa {
        color: #1a1f71;
        font-style: italic;
        font-size: 0.8125rem;
      }
      .pago.amex {
        background: #2e77bc;
        color: #fff;
      }
      .pago.mastercard i {
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: #eb001b;
      }
      .pago.mastercard i + i {
        background: #f79e1b;
        margin-left: -6px;
        opacity: 0.9;
      }
      .pago.mercado-pago {
        gap: 5px;
        padding: 2px;
        color: #0a0a6b;
        font-weight: 700;
        font-size: 8.5px;
        line-height: 1;
        text-align: left;
        min-width: 94px;
      }

      /* Tableta: la marca ocupa su propia fila y deja espacio a las columnas */
      @media (max-width: 960px) {
        .rejilla {
          grid-template-columns: repeat(var(--_grupos, 3), minmax(0, 1fr)) minmax(9rem, 1.3fr);
        }
        .marca {
          grid-column: 1 / -1;
        }
      }

      /* Celular */
      .estrecho .cont {
        padding: 2rem 1rem 0;
      }
      .estrecho .boletin {
        margin-bottom: 1.75rem;
      }
      .estrecho .rejilla {
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
      }
      .estrecho .marca {
        text-align: center;
        padding-bottom: 1.5rem;
      }
      .estrecho .descripcion {
        margin: 0.875rem auto 1.125rem;
      }
      .estrecho .redes {
        justify-content: center;
      }
      .estrecho .grupo {
        border-top: 1px solid var(--_f-borde);
      }
      .estrecho .grupo .titulo {
        margin: 0;
      }
      .estrecho .enlaces {
        padding: 0 0.125rem 1rem;
      }
      .estrecho .enlaces[hidden] {
        display: none;
      }
      .estrecho .contacto {
        border-top: 1px solid var(--_f-borde);
        padding-top: 1.25rem;
      }
      .estrecho .pie {
        flex-direction: column;
        text-align: center;
        margin-top: 1.5rem;
      }
      .estrecho .derechos,
      .estrecho .pagos {
        justify-content: center;
      }
    `,
  ];

  /** Nombre del negocio: se usa en el © y como texto del logo si no hay imagen. */
  @property() nombre = '';

  /** URL de la imagen del logo. */
  @property() logo = '';

  @property({ attribute: 'logo-alt' }) logoAlt = '';

  /** `href` que viaja en `clic-enlace` al tocar el logo (con `id: "inicio"`). */
  @property({ attribute: 'logo-href' }) logoHref = '/';

  @property() descripcion = '';

  /** Grupos de enlaces. Como atributo, en JSON. */
  @property({ type: Array }) grupos: GrupoFooter[] = [];

  /** Redes sociales. Como atributo, en JSON. */
  @property({ type: Array }) redes: RedFooter[] = [];

  /** Datos de contacto. Como atributo, en JSON. */
  @property({ type: Object }) contacto: ContactoFooter = {};

  /** Logos de pago a mostrar, en orden. Como atributo, en JSON. */
  @property({ type: Array, attribute: 'metodos-pago' }) metodosPago: MetodoPago[] = [];

  /** Título de la columna de contacto. */
  @property({ attribute: 'titulo-contacto' }) tituloContacto = 'Contacto';

  /** Reemplaza el texto después de "© año". */
  @property({ attribute: 'texto-derechos' }) textoDerechos = '';

  @state() private estrecho = false;
  @state() private abiertos = new Set<number>();
  @state() private conBoletin = false;

  private consulta?: MediaQueryList;
  private alCambiarAncho = () => {
    this.estrecho = this.consulta?.matches ?? false;
  };

  override connectedCallback() {
    super.connectedCallback();
    this.consulta = window.matchMedia(CONSULTA_ESTRECHO);
    this.consulta.addEventListener('change', this.alCambiarAncho);
    this.alCambiarAncho();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.consulta?.removeEventListener('change', this.alCambiarAncho);
  }

  override render() {
    const { direccion, telefono, correo, horario } = this.contacto;
    const conContacto = Boolean(direccion || telefono || correo || horario);
    const derechos = this.textoDerechos || `${this.nombre}. Todos los derechos reservados.`;

    return html`
      <footer class=${this.estrecho ? 'estrecho' : ''}>
        <div class="cont">
          <div class="boletin" ?hidden=${!this.conBoletin}>
            <slot name="boletin" @slotchange=${this.revisarBoletin}></slot>
          </div>

          <div class="rejilla" style="--_grupos: ${this.grupos.length}">
            <div class="marca">
              ${this.renderLogo()}
              ${this.descripcion ? html`<p class="descripcion">${this.descripcion}</p>` : nothing}
              ${this.redes.length
                ? html`<ul class="redes">
                    ${this.redes.map((r) => this.renderRed(r))}
                  </ul>`
                : nothing}
            </div>

            ${this.grupos.map((g, i) => this.renderGrupo(g, i))}

            <div class="contacto">
              ${conContacto ? html`<h2 class="titulo">${this.tituloContacto}</h2>` : nothing}
              <address>
                ${direccion ? html`<p class="dato">${iconoMapPin}<span>${direccion}</span></p>` : nothing}
                ${telefono
                  ? html`<p class="dato">
                      ${iconoPhone}<a href="tel:${telefono.replace(/[^\d+]/g, '')}">${telefono}</a>
                    </p>`
                  : nothing}
                ${correo ? html`<p class="dato">${iconoMail}<a href="mailto:${correo}">${correo}</a></p>` : nothing}
                ${horario ? html`<p class="dato">${iconoClock}<span>${horario}</span></p>` : nothing}
              </address>
              <slot name="extra"></slot>
            </div>
          </div>

          <div class="pie">
            <div class="derechos">
              <span>© ${new Date().getFullYear()} ${derechos}</span>
              <slot name="pie"></slot>
            </div>
            ${this.metodosPago.length
              ? html`<ul class="pagos" aria-label="Métodos de pago">
                  ${this.metodosPago.map((m) => this.renderPago(m))}
                </ul>`
              : nothing}
          </div>
        </div>
      </footer>
    `;
  }

  private renderLogo() {
    if (!this.logo && !this.nombre) return nothing;
    const contenido = this.logo
      ? html`<img src=${this.logo} alt=${this.logoAlt || this.nombre} />`
      : html`<span>${this.nombre}</span>`;
    const enlace: EnlaceFooter = { texto: this.nombre, href: this.logoHref, id: 'inicio' };
    return html`<a class="logo" href=${this.logoHref} @click=${(e: MouseEvent) => this.clic(e, enlace)}>
      ${contenido}
    </a>`;
  }

  private renderRed({ red, url, etiqueta }: RedFooter) {
    const datos = iconosRedes[red];
    if (!datos) return nothing;
    return html`<li>
      <a href=${url} target="_blank" rel="noopener noreferrer" aria-label=${etiqueta || datos.nombre} title=${etiqueta || datos.nombre}>
        ${datos.icono}
      </a>
    </li>`;
  }

  private renderGrupo(grupo: GrupoFooter, indice: number) {
    const abierto = !this.estrecho || this.abiertos.has(indice);
    const idLista = `grupo-${indice}`;
    return html`
      <nav class="grupo" aria-label=${grupo.titulo}>
        <h2 class="titulo">
          ${this.estrecho
            ? html`<button aria-expanded=${abierto} aria-controls=${idLista} @click=${() => this.alternar(indice)}>
                ${grupo.titulo} ${iconoChevronDown}
              </button>`
            : grupo.titulo}
        </h2>
        <ul class="enlaces" id=${idLista} ?hidden=${!abierto}>
          ${grupo.enlaces.map(
            (enlace) => html`<li>
              <a href=${enlace.href || '#'} @click=${(e: MouseEvent) => this.clic(e, enlace, grupo.titulo)}>
                ${enlace.texto}
              </a>
            </li>`,
          )}
        </ul>
      </nav>
    `;
  }

  private renderPago(metodo: MetodoPago) {
    const datos = metodosPago[metodo];
    if (!datos) return nothing;
    return html`<li class="pago ${metodo}" role="img" aria-label=${datos.nombre} title=${datos.nombre}>
      ${datos.contenido}
    </li>`;
  }

  private alternar(indice: number) {
    const abiertos = new Set(this.abiertos);
    if (!abiertos.delete(indice)) abiertos.add(indice);
    this.abiertos = abiertos;
  }

  private clic(evento: MouseEvent, enlace: EnlaceFooter, grupo?: string) {
    // Ctrl/Cmd/Shift + clic o clic con rueda: que el navegador abra el href.
    if (enlace.href && (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.button !== 0)) return;
    evento.preventDefault();
    emitir<DetalleClicEnlace>(this, 'clic-enlace', { enlace, grupo });
  }

  private revisarBoletin(evento: Event) {
    this.conBoletin = (evento.target as HTMLSlotElement).assignedNodes({ flatten: true }).length > 0;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-custom-footer': LrCustomFooter;
  }
}
