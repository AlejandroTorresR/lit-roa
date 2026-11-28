import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import {
  emitir,
  estilosBase,
  iconoChevronDown,
  iconoMenu2,
  iconoShoppingBag,
  iconoUser,
  tokens,
} from '@lit-roa/base';
import '@lit-roa/buscador';
import '@lit-roa/menu-lateral';
import type { LrMenuLateral, LigaMenu } from '@lit-roa/menu-lateral';
import type { Sugerencia } from '@lit-roa/buscador';

/** Campana (Tabler `bell`). */
const iconoBell = html`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" /><path d="M9 17v1a3 3 0 0 0 6 0v-1" /></svg>`;

export interface LigaHeader {
  texto: string;
  href?: string;
  id?: string;
  /** Submenú sencillo. */
  hijos?: LigaHeader[];
  /** Mega menú: columnas con título. Si hay `columnas` se ignoran `hijos`. */
  columnas?: { titulo: string; ligas: LigaHeader[] }[];
  /** Tarjeta destacada a la derecha del mega menú. */
  promo?: { titulo: string; texto?: string; imagen?: string; href?: string; id?: string };
}

export interface DetalleNavegar {
  liga: LigaHeader;
}

/**
 * Encabezado de la tienda: logo, ligas con submenús o mega menú, buscador,
 * notificaciones, cuenta y carrito. En pantallas angostas muestra un menú
 * lateral, donde va la cuenta para no llenar el encabezado de botones. Puede
 * quedarse pegado arriba y hacerse más bajo al hacer scroll.
 *
 * Las ligas no navegan solas: el sitio escucha `navegar` y decide.
 *
 * @fires navegar - Al tocar una liga, el logo o una promoción. `detail`: `{ liga }`.
 * @fires abrir-carrito - Al tocar el carrito.
 * @fires abrir-cuenta - Al tocar "Entrar" o el nombre de la persona.
 * @fires abrir-notificaciones - Al tocar la campana (solo con `con-avisos`).
 * @fires buscar-texto - (del buscador) Al escribir. `detail`: `{ texto }`.
 * @fires buscar - (del buscador) Al presionar Enter. `detail`: `{ texto }`.
 * @fires elegir-sugerencia - (del buscador) `detail`: `{ sugerencia }`.
 * @slot anuncio - Arriba de todo, por ejemplo `<lr-barra-anuncio>`.
 * @slot carrito - Reemplaza el botón del carrito (por ejemplo con `<lr-mini-carrito>`).
 * @slot menu-pie - Contenido extra abajo del menú de celular.
 */
@customElement('lr-custom-header')
export class LrCustomHeader extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        --_fondo: var(--lr-header-fondo, #292929);
        --_texto: var(--lr-header-texto, #ffffff);
        --_alto: var(--lr-header-alto, 4.75rem);
        --_alto-compacto: var(--lr-header-alto-compacto, 3.5rem);
        position: relative;
        z-index: var(--lr-header-capa, 50);
      }
      :host([pegajoso]) {
        position: sticky;
        top: 0;
        transition: transform 0.25s ease;
      }
      :host([escondido]) {
        transform: translateY(-100%);
      }
      header {
        background: var(--_fondo);
        color: var(--_texto);
        transition: box-shadow 0.2s;
      }
      :host([compacto]) header {
        box-shadow: 0 4px 14px rgb(0 0 0 / 0.25);
      }
      :host([compacto]) .anuncio {
        display: none;
      }
      .fila {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        max-width: var(--lr-header-ancho, 1200px);
        height: var(--_alto);
        margin: 0 auto;
        padding: 0 1.5rem;
        transition: height 0.2s;
      }
      :host([compacto]) .fila {
        height: var(--_alto-compacto);
      }
      button,
      a {
        font: inherit;
        color: inherit;
      }
      button {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
      }
      a {
        text-decoration: none;
      }
      button:focus-visible,
      a:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
        border-radius: 8px;
      }
      .logo {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        flex: none;
        font-weight: 800;
        font-size: 1.1875rem;
        white-space: nowrap;
      }
      .logo img {
        height: 2.5rem;
        width: auto;
        max-width: 10rem;
        object-fit: contain;
        transition: height 0.2s;
      }
      :host([compacto]) .logo img {
        height: 2rem;
      }
      .fila nav > ul {
        display: flex;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .liga {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.5rem 0.75rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 0.9375rem;
        white-space: nowrap;
        opacity: 0.9;
      }
      .liga:hover,
      .liga[aria-expanded='true'] {
        opacity: 1;
        background: rgb(255 255 255 / 0.1);
      }
      .liga svg {
        transition: transform 0.2s;
      }
      .liga[aria-expanded='true'] svg {
        transform: rotate(180deg);
      }
      li {
        position: relative;
      }
      .submenu {
        position: absolute;
        top: calc(100% + 0.5rem);
        left: 0;
        min-width: 13rem;
        margin: 0;
        padding: 0.5rem;
        list-style: none;
        background: #fff;
        color: #111827;
        border-radius: 12px;
        box-shadow: 0 18px 30px rgb(0 0 0 / 0.18);
      }
      /* Puente invisible sobre el hueco: el mouse sigue dentro del <li> al bajar al submenú. */
      .submenu::before {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 100%;
        height: 0.75rem;
      }
      .submenu a,
      .mega a {
        display: block;
        padding: 0.5rem 0.75rem;
        border-radius: 8px;
      }
      .submenu a:hover,
      .mega a:hover {
        background: #f3f4f6;
      }
      .mega {
        position: absolute;
        left: 0;
        right: 0;
        top: 100%;
        background: #fff;
        color: #111827;
        box-shadow: 0 18px 30px rgb(0 0 0 / 0.15);
      }
      .mega .dentro {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
        gap: 2rem;
        max-width: var(--lr-header-ancho, 1200px);
        margin: 0 auto;
        padding: 1.75rem 1.5rem;
      }
      .mega .dentro.con-promo {
        grid-template-columns: repeat(var(--_columnas), minmax(9rem, 1fr)) minmax(14rem, 1.3fr);
      }
      .mega h3 {
        margin: 0 0 0.375rem 0.75rem;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #6b7280;
      }
      .mega ul {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .mega .promo {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 0.25rem;
        min-height: 10rem;
        padding: 1.25rem;
        border-radius: 12px;
        background: var(--lr-header-promo-fondo, linear-gradient(135deg, #7c2d12, #c2410c)) center / cover;
        color: #fff;
      }
      .promo b {
        font-size: 1.1875rem;
      }
      .promo span {
        font-size: 0.8125rem;
        opacity: 0.9;
      }
      lr-buscador {
        flex: 1;
        min-width: 9rem;
        max-width: 22rem;
        margin-left: auto;
        --lr-color-texto: #111827;
        --lr-buscador-borde: transparent;
      }
      .acciones {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        flex: none;
      }
      .solo-acciones {
        margin-left: auto;
      }
      .icono {
        position: relative;
        display: grid;
        place-items: center;
        width: 2.625rem;
        height: 2.625rem;
        border-radius: 999px;
        font-size: 1.375rem;
      }
      .icono:hover,
      .cuenta:hover {
        background: rgb(255 255 255 / 0.1);
      }
      .cuenta {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        height: 2.625rem;
        padding: 0 0.75rem 0 0.5rem;
        border-radius: 999px;
        font-size: 0.875rem;
        font-weight: 600;
      }
      .nombre-usuario {
        max-width: 9rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .cuenta svg {
        font-size: 1.25rem;
      }
      .avatar {
        display: grid;
        place-items: center;
        width: 1.875rem;
        height: 1.875rem;
        border-radius: 999px;
        background: var(--lr-header-avatar, #fbbf24);
        color: #292929;
        font-size: 0.75rem;
        font-weight: 800;
      }
      .globo {
        position: absolute;
        top: 0.1875rem;
        right: 0;
        min-width: 1.1875rem;
        height: 1.1875rem;
        padding: 0 0.3125rem;
        border-radius: 999px;
        border: 2px solid var(--_fondo);
        background: var(--lr-header-globo, #ea580c);
        color: #fff;
        font-size: 0.6875rem;
        font-weight: 800;
        line-height: 0.8rem;
        text-align: center;
      }
      .solo-lectores {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }

      /* Celular */
      .celular .fila {
        gap: 0.25rem;
        padding: 0 0.5rem;
        height: 3.75rem;
      }
      :host([compacto]) .celular .fila {
        height: 3.25rem;
      }
      /* El logo va pegado al botón del menú, no centrado */
      .celular .logo {
        flex: 1;
        justify-content: flex-start;
        margin-left: 0.25rem;
        font-size: 1.0625rem;
        min-width: 0;
      }
      .celular .logo img {
        height: 2rem;
      }
      .celular .acciones {
        gap: 0;
      }
      .celular .barra-buscar {
        padding: 0 0.75rem 0.75rem;
      }
      :host([compacto]) .celular .barra-buscar {
        display: none;
      }
      .celular lr-buscador {
        max-width: none;
        margin: 0;
      }

      /* El menú de celular es lr-menu-lateral: su cabecera ya toma --lr-header-fondo y --lr-header-texto */
      .pie {
        display: grid;
        gap: 0.75rem;
      }
      .boton-cuenta {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        height: 2.875rem;
        border-radius: 10px;
        background: var(--_fondo);
        color: var(--_texto);
        font-weight: 700;
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pegajoso]),
        .fila {
          transition: none;
          animation: none;
        }
      }
    `,
  ];

  /** URL de la imagen del logo. */
  @property() logo = '';

  /** Nombre de la tienda (texto junto al logo y texto alternativo). */
  @property() nombre = '';

  /** Liga del logo. */
  @property({ attribute: 'href-inicio' }) hrefInicio = '/';

  /** Ligas del menú. Como atributo, en JSON. */
  @property({ type: Array }) ligas: LigaHeader[] = [];

  /** Piezas en el carrito (globito). */
  @property({ type: Number }) piezas = 0;

  /** Muestra la campana de notificaciones (por ejemplo, solo con sesión iniciada). */
  @property({ type: Boolean, attribute: 'con-avisos' }) conAvisos = false;

  /** Notificaciones sin leer (globito de la campana). */
  @property({ type: Number }) avisos = 0;

  @property({ attribute: 'texto-avisos' }) textoAvisos = 'Notificaciones';

  /** Nombre de la persona con sesión iniciada; vacío muestra "Entrar". */
  @property() usuario = '';

  @property({ attribute: 'texto-entrar' }) textoEntrar = 'Entrar';

  @property({ attribute: 'texto-cuenta' }) textoCuenta = 'Mi cuenta y pedidos';

  /** Oculta el buscador. */
  @property({ type: Boolean, attribute: 'sin-buscador' }) sinBuscador = false;

  /** Oculta el carrito (por ejemplo, en una tienda que solo muestra su catálogo). */
  @property({ type: Boolean, attribute: 'sin-carrito' }) sinCarrito = false;

  /** Oculta el botón de cuenta ("Entrar" o el nombre), también en el menú lateral. */
  @property({ type: Boolean, attribute: 'sin-cuenta' }) sinCuenta = false;

  @property({ attribute: 'placeholder-buscador' }) placeholderBuscador = 'Buscar en la tienda';

  /** Sugerencias para el buscador (ver `lr-buscador`). */
  @property({ type: Array }) sugerencias: Sugerencia[] = [];

  @property({ type: Boolean, attribute: 'buscando' }) buscando = false;

  /** Se queda pegado arriba y se hace más bajo al hacer scroll. */
  @property({ type: Boolean, reflect: true }) pegajoso = false;

  /** Con `pegajoso`, se esconde al bajar y aparece al subir. */
  @property({ type: Boolean, attribute: 'ocultar-al-bajar' }) ocultarAlBajar = false;

  /** Ancho (px) del header debajo del cual se usa la vista de celular. */
  @property({ type: Number, attribute: 'ancho-celular' }) anchoCelular = 900;

  @property({ type: Boolean, reflect: true }) compacto = false;
  @property({ type: Boolean, reflect: true }) escondido = false;

  @state() private celular = false;
  @state() private abierta = -1;
  @state() private conAnuncio = false;

  @query('lr-menu-lateral') private menu?: LrMenuLateral;

  private observador?: ResizeObserver;
  private ultimoScroll = 0;
  private cierre?: ReturnType<typeof setTimeout>;

  override connectedCallback() {
    super.connectedCallback();
    this.observador = new ResizeObserver(([e]) => (this.celular = e.contentRect.width < this.anchoCelular));
    this.observador.observe(this);
    window.addEventListener('scroll', this.alScroll, { passive: true });
    document.addEventListener('click', this.alClicFuera);
    document.addEventListener('keydown', this.alEscape);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.observador?.disconnect();
    window.removeEventListener('scroll', this.alScroll);
    document.removeEventListener('click', this.alClicFuera);
    document.removeEventListener('keydown', this.alEscape);
    clearTimeout(this.cierre);
  }

  override render() {
    return html`<header class=${this.celular ? 'celular' : ''} part="header">
      <div class="anuncio" ?hidden=${!this.conAnuncio}>
        <slot name="anuncio" @slotchange=${this.alCambiarAnuncio}></slot>
      </div>
      ${this.celular ? this.vistaCelular() : this.vistaEscritorio()}
    </header>`;
  }

  /** Abre el menú de celular. */
  abrirMenu() {
    this.menu?.abrir();
  }

  /** Cierra el menú de celular y los submenús. */
  cerrarMenu() {
    this.menu?.cerrar();
    this.cerrarSubmenu();
  }

  private vistaEscritorio() {
    const liga = this.ligas[this.abierta];
    return html`<div class="fila">
        ${this.logoTpl()}
        ${this.ligas.length
          ? html`<nav aria-label="Principal">
              <ul>
                ${this.ligas.map((l, i) => this.ligaEscritorio(l, i))}
              </ul>
            </nav>`
          : nothing}
        ${this.buscadorTpl()}
        <div class="acciones ${this.sinBuscador ? 'solo-acciones' : ''}">${this.avisosTpl()} ${this.cuentaTpl()} ${this.carritoTpl()}</div>
      </div>
      ${liga?.columnas?.length ? this.megaTpl(liga) : nothing}`;
  }

  private vistaCelular() {
    return html`<div class="fila">
        <button class="icono" aria-label="Abrir menú" aria-haspopup="dialog" @click=${this.abrirMenu}>${iconoMenu2}</button>
        ${this.logoTpl()}
        <div class="acciones">${this.avisosTpl()} ${this.carritoTpl()}</div>
      </div>
      ${this.sinBuscador ? nothing : html`<div class="barra-buscar">${this.buscadorTpl()}</div>`}
      <lr-menu-lateral
        .ligas=${this.ligasMenu()}
        logo=${this.logo}
        nombre=${this.nombre}
        href-inicio=${this.hrefInicio}
        @cerrar=${() => (this.abierta = -1)}
      >
        <div slot="pie" class="pie">
          <slot name="menu-pie"></slot>
          ${this.sinCuenta
            ? nothing
            : html`<button class="boton-cuenta" @click=${this.alCuenta}>
                ${this.usuario
                  ? html`<span class="avatar" aria-hidden="true">${this.iniciales()}</span> ${this.textoCuenta}`
                  : html`${iconoUser} ${this.textoEntrar}`}
              </button>`}
        </div>
      </lr-menu-lateral>`;
  }

  private logoTpl() {
    const inicio: LigaHeader = { texto: this.nombre || 'Inicio', href: this.hrefInicio, id: 'inicio' };
    return html`<a class="logo" href=${this.hrefInicio} part="logo" @click=${(e: MouseEvent) => this.alNavegar(e, inicio)}>
      ${this.logo ? html`<img src=${this.logo} alt=${this.nombre ? '' : 'Inicio'} />` : nothing}
      ${this.nombre ? html`<span>${this.nombre}</span>` : nothing}
    </a>`;
  }

  private buscadorTpl() {
    if (this.sinBuscador) return nothing;
    return html`<lr-buscador
      placeholder=${this.placeholderBuscador}
      .sugerencias=${this.sugerencias}
      ?cargando=${this.buscando}
      ver-todo
    ></lr-buscador>`;
  }

  /** Cuenta en escritorio; en celular va en el menú lateral. */
  private cuentaTpl() {
    if (this.sinCuenta) return nothing;
    return html`<button class="cuenta" @click=${this.alCuenta}>
      ${this.usuario
        ? html`<span class="avatar" aria-hidden="true">${this.iniciales()}</span><span class="solo-lectores">${this.textoCuenta}:</span><span class="nombre-usuario">${this.usuario.split(/\s+/)[0]}</span>`
        : html`${iconoUser}${this.textoEntrar}`}
    </button>`;
  }

  private avisosTpl() {
    if (!this.conAvisos) return nothing;
    const n = Math.max(0, Math.floor(this.avisos));
    return html`<button
      class="icono"
      aria-label=${n > 0 ? `${this.textoAvisos}, ${n} sin leer` : this.textoAvisos}
      @click=${this.alAvisos}
    >
      ${iconoBell}${n > 0 ? html`<span class="globo" aria-hidden="true">${n > 99 ? '99+' : n}</span>` : nothing}
    </button>`;
  }

  private carritoTpl() {
    if (this.sinCarrito) return nothing;
    return html`<slot name="carrito">
      <button class="icono" aria-label="Carrito, ${this.piezas} ${this.piezas === 1 ? 'pieza' : 'piezas'}" @click=${this.alCarrito}>
        ${iconoShoppingBag}${this.piezas > 0 ? html`<span class="globo" aria-hidden="true">${this.piezas > 99 ? '99+' : this.piezas}</span>` : nothing}
      </button>
    </slot>`;
  }

  private ligaEscritorio(liga: LigaHeader, i: number) {
    const conSub = !!(liga.columnas?.length || liga.hijos?.length);
    if (!conSub) {
      return html`<li><a class="liga" href=${liga.href || '#'} @click=${(e: MouseEvent) => this.alNavegar(e, liga)}>${liga.texto}</a></li>`;
    }
    const abierta = this.abierta === i;
    return html`<li @mouseenter=${() => this.abrirSubmenu(i)} @mouseleave=${() => this.alSalirLiga(i)}>
      <button class="liga" aria-expanded=${abierta} @click=${(e: MouseEvent) => this.alClicLiga(e, i)}>${liga.texto} ${iconoChevronDown}</button>
      ${abierta && !liga.columnas?.length
        ? html`<ul class="submenu">
            ${liga.hijos!.map((h) => html`<li><a href=${h.href || '#'} @click=${(e: MouseEvent) => this.alNavegar(e, h)}>${h.texto}</a></li>`)}
          </ul>`
        : nothing}
    </li>`;
  }

  private megaTpl(liga: LigaHeader) {
    const promo = liga.promo;
    const indice = this.abierta;
    return html`<div class="mega" @mouseenter=${() => this.abrirSubmenu(indice)} @mouseleave=${() => this.cerrarConRetraso()}>
      <div class="dentro ${promo ? 'con-promo' : ''}" style="--_columnas: ${liga.columnas!.length}">
        ${liga.columnas!.map(
          (c) => html`<div>
            <h3>${c.titulo}</h3>
            <ul>
              ${c.ligas.map((l) => html`<li><a href=${l.href || '#'} @click=${(e: MouseEvent) => this.alNavegar(e, l)}>${l.texto}</a></li>`)}
            </ul>
          </div>`,
        )}
        ${promo
          ? html`<a
              class="promo"
              href=${promo.href || '#'}
              style=${promo.imagen ? `background-image: linear-gradient(0deg, rgb(0 0 0 / .55), rgb(0 0 0 / 0) 70%), url(${promo.imagen})` : ''}
              @click=${(e: MouseEvent) => this.alNavegar(e, { texto: promo.titulo, href: promo.href, id: promo.id })}
            >
              <b>${promo.titulo}</b>${promo.texto ? html`<span>${promo.texto}</span>` : nothing}
            </a>`
          : nothing}
      </div>
    </div>`;
  }

  /** Ligas para el menú de celular: el mega menú se aplana con sus títulos como grupos. */
  private ligasMenu(): LigaMenu[] {
    return this.ligas.map((l) => ({
      texto: l.texto,
      href: l.href,
      id: l.id,
      hijos: l.columnas?.length ? l.columnas.flatMap((c) => [{ grupo: c.titulo }, ...c.ligas]) : l.hijos,
    }));
  }

  private iniciales() {
    return this.usuario
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]!.toUpperCase())
      .join('');
  }

  private alNavegar(evento: MouseEvent, liga: LigaHeader) {
    if (liga.href && (evento.ctrlKey || evento.metaKey)) return;
    evento.preventDefault();
    this.cerrarMenu();
    emitir<DetalleNavegar>(this, 'navegar', { liga });
  }

  private alCuenta = () => {
    this.cerrarMenu();
    emitir(this, 'abrir-cuenta');
  };

  private alAvisos = () => {
    this.cerrarMenu();
    emitir(this, 'abrir-notificaciones');
  };

  private alCarrito = () => {
    this.cerrarMenu();
    emitir(this, 'abrir-carrito');
  };

  private alClicLiga(evento: MouseEvent, i: number) {
    // Con mouse el hover ya lo abrió: el clic no debe cerrarlo. Con teclado (detail 0) alterna.
    if (evento.detail === 0) this.abierta === i ? this.cerrarSubmenu() : this.abrirSubmenu(i);
    else this.abrirSubmenu(i);
  }

  private alSalirLiga(i: number) {
    // El mega menú vive fuera del <li>; se cierra cuando el mouse sale de él.
    if (!this.ligas[i]?.columnas?.length) this.cerrarConRetraso();
  }

  private abrirSubmenu(i: number) {
    clearTimeout(this.cierre);
    this.abierta = i;
  }

  private cerrarSubmenu() {
    clearTimeout(this.cierre);
    this.abierta = -1;
  }

  /** Cierra tras un momento, para que el mouse pueda cruzar en diagonal o por un hueco sin perder el submenú. */
  private cerrarConRetraso() {
    clearTimeout(this.cierre);
    this.cierre = setTimeout(() => (this.abierta = -1), 250);
  }

  private alCambiarAnuncio(e: Event) {
    this.conAnuncio = (e.target as HTMLSlotElement).assignedElements().length > 0;
  }

  private alClicFuera = (e: MouseEvent) => {
    if (this.abierta >= 0 && !e.composedPath().includes(this)) this.cerrarSubmenu();
  };

  private alEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.abierta >= 0) this.cerrarSubmenu();
  };

  private alScroll = () => {
    if (!this.pegajoso) return;
    const y = window.scrollY;
    this.compacto = y > 40;
    if (this.ocultarAlBajar) this.escondido = y > 200 && y > this.ultimoScroll && this.abierta < 0;
    this.ultimoScroll = y;
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-custom-header': LrCustomHeader;
  }
}
