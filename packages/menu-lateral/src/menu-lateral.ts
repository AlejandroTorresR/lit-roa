import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronDown, iconoX, tokens } from '@lit-roa/base';

export interface LigaMenu {
  texto: string;
  href?: string;
  id?: string;
  /** Submenú en acordeón. Un `{ grupo }` pinta un subtítulo entre ligas. */
  hijos?: (LigaMenu | GrupoMenu)[];
}

export interface GrupoMenu {
  grupo: string;
}

export interface DetalleNavegarMenu {
  liga: LigaMenu;
}

/**
 * Menú lateral que entra desde la izquierda: cabecera con logo y cerrar,
 * ligas con submenús en acordeón y un pie libre. Se abre como diálogo modal
 * (capa superior), así que funciona sin importar dónde esté en la página.
 *
 * Las ligas no navegan solas: el sitio escucha `navegar` y decide
 * (ctrl/cmd + clic sí abre la liga en otra pestaña).
 *
 * @fires navegar - Al tocar una liga o el logo. `detail`: `{ liga }`.
 * @fires abrir - Al abrirse.
 * @fires cerrar - Al cerrarse (botón, Escape, clic en el fondo o al navegar).
 * @slot pie - Abajo del menú (por ejemplo, idioma o botón de cuenta).
 * @csspart panel - El panel blanco.
 * @csspart cabecera - La franja del logo.
 * @csspart logo - El logo.
 */
@customElement('lr-menu-lateral')
export class LrMenuLateral extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: contents;
        /* Los valores por omisión del header sirven de respaldo para que se vea igual dentro de él */
        --_m-cab-fondo: var(--lr-menu-cabecera-fondo, var(--lr-header-fondo, #292929));
        --_m-cab-texto: var(--lr-menu-cabecera-texto, var(--lr-header-texto, #ffffff));
        --_m-fondo: var(--lr-menu-fondo, #ffffff);
        --_m-texto: var(--lr-menu-texto, #111827);
        --_m-sub: var(--lr-menu-texto-sub, #374151);
        --_m-grupo: var(--lr-menu-grupo, #6b7280);
        --_m-linea: var(--lr-menu-linea, #f3f4f6);
        --_m-linea-pie: var(--lr-menu-linea-pie, #e5e7eb);
        --_m-hover: var(--lr-menu-hover, transparent);
        --_m-submenu: var(--lr-menu-submenu-fondo, transparent);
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
        outline-offset: -2px;
        border-radius: 8px;
      }
      dialog {
        position: fixed;
        inset: 0 auto 0 0;
        width: var(--lr-menu-ancho, min(86vw, 21rem));
        max-width: none;
        height: 100%;
        max-height: none;
        margin: 0;
        padding: 0;
        border: 0;
        background: var(--_m-fondo);
        color: var(--_m-texto);
        display: flex;
        flex-direction: column;
        animation: entrar 0.25s ease-out;
      }
      dialog:not([open]) {
        display: none;
      }
      dialog::backdrop {
        background: var(--lr-menu-capa, rgb(0 0 0 / 0.45));
      }
      @keyframes entrar {
        from {
          transform: translateX(-100%);
        }
      }
      .cab {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.75rem 0.75rem 0.75rem 1.125rem;
        background: var(--_m-cab-fondo);
        color: var(--_m-cab-texto);
      }
      .logo {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        font-weight: 800;
        font-size: 1.0625rem;
        white-space: nowrap;
        min-width: 0;
      }
      .logo img {
        height: 2rem;
        width: auto;
        max-width: 10rem;
        object-fit: contain;
      }
      .cerrar {
        display: grid;
        place-items: center;
        width: 2.625rem;
        height: 2.625rem;
        border-radius: 999px;
        font-size: 1.375rem;
      }
      .cerrar:hover {
        background: color-mix(in srgb, currentColor 12%, transparent);
      }
      .menu {
        flex: 1;
        overflow-y: auto;
        margin: 0;
        padding: 0.25rem 0;
        list-style: none;
      }
      .menu > li > a,
      .menu > li > button {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 0.875rem 1.125rem;
        border-bottom: 1px solid var(--_m-linea);
        font-weight: 600;
      }
      .menu a:hover,
      .menu button:hover {
        background: var(--_m-hover);
      }
      .menu button svg {
        transition: transform 0.2s;
      }
      .menu button[aria-expanded='true'] svg {
        transform: rotate(180deg);
      }
      .menu ul {
        margin: 0;
        padding: 0.25rem 0;
        list-style: none;
        background: var(--_m-submenu);
      }
      .menu ul a {
        display: block;
        padding: 0.6875rem 1.125rem 0.6875rem 2.125rem;
        color: var(--_m-sub);
      }
      .menu ul .grupo {
        padding: 0.75rem 1.125rem 0.25rem 2.125rem;
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--_m-grupo);
      }
      .pie {
        display: grid;
        gap: 0.75rem;
        padding: 1rem 1.125rem;
        border-top: 1px solid var(--_m-linea-pie);
      }
      .pie:not(.con-pie) {
        display: none;
      }
      @media (prefers-reduced-motion: reduce) {
        dialog {
          animation: none;
        }
      }
    `,
  ];

  /** Ligas del menú. Como atributo, en JSON. */
  @property({ type: Array }) ligas: LigaMenu[] = [];

  /** URL de la imagen del logo de la cabecera. */
  @property() logo = '';

  /** Nombre junto al logo (y texto alternativo). */
  @property() nombre = '';

  /** Liga del logo. */
  @property({ attribute: 'href-inicio' }) hrefInicio = '/';

  /** Texto de la liga extra al final de un submenú cuya liga tiene `href` ("Ver todo café"). */
  @property({ attribute: 'texto-ver-todo' }) textoVerTodo = 'Ver todo';

  @property({ attribute: 'texto-menu' }) textoMenu = 'Menú';
  @property({ attribute: 'texto-cerrar' }) textoCerrar = 'Cerrar menú';

  /** Despliega desde el inicio el primer submenú (la primera liga con hijos). */
  @property({ type: Boolean, attribute: 'desplegar-primero' }) desplegarPrimero = false;

  /** Abierto o cerrado; también se controla con `abrir()` y `cerrar()`. */
  @property({ type: Boolean, reflect: true }) abierto = false;

  @state() private abiertas = new Set<number>();
  @state() private conPie = false;

  @query('dialog') private dialogo!: HTMLDialogElement;

  private yaDesplego = false;

  /** Abre el menú. */
  abrir() {
    this.abierto = true;
  }

  /** Cierra el menú (los submenús abiertos se quedan así para la próxima vez). */
  cerrar() {
    this.abierto = false;
  }

  /** Abre los submenús indicados (por índice), por ejemplo para mostrar uno ya desplegado. */
  desplegar(...indices: number[]) {
    this.abiertas = new Set([...this.abiertas, ...indices]);
  }

  override willUpdate(cambios: Map<string, unknown>) {
    // Solo la primera vez que hay ligas: después respeta lo que la persona abrió o cerró
    if (this.desplegarPrimero && !this.yaDesplego && (cambios.has('ligas') || cambios.has('desplegarPrimero'))) {
      const i = this.ligas.findIndex((l) => l.hijos?.length);
      if (i >= 0) {
        this.abiertas = new Set([...this.abiertas, i]);
        this.yaDesplego = true;
      }
    }
  }

  override updated(cambios: Map<string, unknown>) {
    if (!cambios.has('abierto') || !this.dialogo) return;
    if (this.abierto && !this.dialogo.open) {
      this.dialogo.showModal();
      emitir(this, 'abrir');
    } else if (!this.abierto && this.dialogo.open) {
      this.dialogo.close();
    }
  }

  override render() {
    return html`<dialog part="panel" aria-label=${this.textoMenu} @click=${this.alClicDialogo} @close=${this.alCerrarDialogo}>
      <div class="cab" part="cabecera">
        ${this.logoTpl()}
        <button class="cerrar" aria-label=${this.textoCerrar} @click=${this.cerrar}>${iconoX}</button>
      </div>
      <nav aria-label=${this.textoMenu} style="display:contents">
        <ul class="menu">
          ${this.ligas.map((l, i) => this.ligaTpl(l, i))}
        </ul>
      </nav>
      <div class="pie ${this.conPie ? 'con-pie' : ''}">
        <slot name="pie" @slotchange=${this.alCambiarPie}></slot>
      </div>
    </dialog>`;
  }

  private logoTpl() {
    if (!this.logo && !this.nombre) return html`<span></span>`;
    const inicio: LigaMenu = { texto: this.nombre || 'Inicio', href: this.hrefInicio, id: 'inicio' };
    return html`<a class="logo" href=${this.hrefInicio} part="logo" @click=${(e: MouseEvent) => this.alNavegar(e, inicio)}>
      ${this.logo ? html`<img src=${this.logo} alt=${this.nombre ? '' : 'Inicio'} />` : nothing}
      ${this.nombre ? html`<span>${this.nombre}</span>` : nothing}
    </a>`;
  }

  private ligaTpl(liga: LigaMenu, i: number) {
    const hijos = liga.hijos ?? [];
    if (!hijos.length) {
      return html`<li><a href=${liga.href || '#'} @click=${(e: MouseEvent) => this.alNavegar(e, liga)}>${liga.texto}</a></li>`;
    }
    const abierta = this.abiertas.has(i);
    return html`<li>
      <button aria-expanded=${abierta} @click=${() => this.alternar(i)}>${liga.texto} ${iconoChevronDown}</button>
      ${abierta
        ? html`<ul>
            ${hijos.map((h) =>
              'grupo' in h
                ? html`<li class="grupo" aria-hidden="true">${h.grupo}</li>`
                : html`<li><a href=${h.href || '#'} @click=${(e: MouseEvent) => this.alNavegar(e, h)}>${h.texto}</a></li>`,
            )}
            ${liga.href
              ? html`<li><a href=${liga.href} @click=${(e: MouseEvent) => this.alNavegar(e, liga)}>${this.textoVerTodo} ${liga.texto.toLowerCase()}</a></li>`
              : nothing}
          </ul>`
        : nothing}
    </li>`;
  }

  private alternar(i: number) {
    const s = new Set(this.abiertas);
    if (s.has(i)) s.delete(i);
    else s.add(i);
    this.abiertas = s;
  }

  private alNavegar(evento: MouseEvent, liga: LigaMenu) {
    if (liga.href && (evento.ctrlKey || evento.metaKey)) return;
    evento.preventDefault();
    this.cerrar();
    emitir<DetalleNavegarMenu>(this, 'navegar', { liga });
  }

  private alClicDialogo(e: MouseEvent) {
    // Clic en el fondo (fuera del panel) cierra el menú.
    if (e.target === this.dialogo) this.cerrar();
  }

  private alCerrarDialogo() {
    // También llega con Escape, que cierra el diálogo sin pasar por cerrar().
    this.abierto = false;
    emitir(this, 'cerrar');
  }

  private alCambiarPie(e: Event) {
    const slot = e.target as HTMLSlotElement;
    this.conPie = slot.assignedNodes({ flatten: true }).some((n) => n.nodeType === Node.ELEMENT_NODE || n.textContent?.trim());
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-menu-lateral': LrMenuLateral;
  }
}
