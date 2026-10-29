import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronLeft, iconoChevronRight, tokens } from '@lit-roa/base';

export interface DetalleCambioPagina {
  pagina: number;
}

/**
 * Paginación numerada (1 … 4 5 6 … 20) o botón "Cargar más" con
 * "Mostrando 24 de 120".
 *
 * Con `href` (ej. `"/productos?pagina={n}"`) los números son ligas reales,
 * buenas para SEO, pero el clic igual se intercepta y lanza `cambio-pagina`.
 *
 * @fires cambio-pagina - Modo `paginas`. `detail`: `{ pagina }` (desde 1).
 * @fires cargar-mas - Modo `cargar-mas`.
 */
@customElement('lr-paginacion')
export class LrPaginacion extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }
      nav ul {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      a {
        display: grid;
        place-items: center;
        min-width: 2.5rem;
        height: 2.5rem;
        padding: 0 0.5rem;
        border-radius: calc(var(--_radio) / 1.5);
        color: var(--_color-texto);
        text-decoration: none;
        font-weight: 600;
        font-size: 0.875rem;
      }
      a:hover {
        background: #f3f4f6;
      }
      a:focus-visible,
      button:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      a[aria-current='page'] {
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
      }
      a[aria-disabled='true'] {
        color: #d1d5db;
        pointer-events: none;
      }
      .flecha {
        font-size: 1.125rem;
      }
      .puntos {
        min-width: 1.5rem;
        text-align: center;
        color: var(--_color-texto-suave);
      }
      .mas {
        display: grid;
        justify-items: center;
        gap: 0.75rem;
      }
      .mas p {
        margin: 0;
        font-size: 0.875rem;
        color: var(--_color-texto-suave);
      }
      .barra {
        width: min(14rem, 100%);
        height: 4px;
        border-radius: 999px;
        background: var(--_color-borde);
        overflow: hidden;
      }
      .barra i {
        display: block;
        height: 100%;
        background: var(--_color-primario);
      }
      button {
        all: unset;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        height: 2.75rem;
        padding: 0 1.5rem;
        border: 1.5px solid var(--_color-primario);
        border-radius: calc(var(--_radio) / 1.5);
        color: var(--_color-primario);
        font-weight: 600;
        cursor: pointer;
      }
      button:hover {
        background: color-mix(in srgb, var(--_color-primario) 8%, transparent);
      }
      button[aria-busy='true'] {
        opacity: 0.6;
        cursor: wait;
      }
      .giro {
        width: 1rem;
        height: 1rem;
        border: 2px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: girar 0.7s linear infinite;
      }
      @keyframes girar {
        to {
          transform: rotate(360deg);
        }
      }
      @media (max-width: 480px) {
        .lejana {
          display: none;
        }
      }
    `,
  ];

  @property() modo: 'paginas' | 'cargar-mas' = 'paginas';

  /** Página actual, desde 1. */
  @property({ type: Number }) pagina = 1;

  @property({ type: Number, attribute: 'total-paginas' }) totalPaginas = 1;

  /** Patrón de liga con `{n}`, ej. `"/productos?pagina={n}"`. */
  @property() href = '';

  /** Modo `cargar-mas`: cuántos se muestran. */
  @property({ type: Number }) mostrando = 0;

  /** Modo `cargar-mas`: cuántos hay en total. */
  @property({ type: Number }) total = 0;

  /** Modo `cargar-mas`: indicador mientras llegan más. */
  @property({ type: Boolean }) cargando = false;

  @property({ attribute: 'texto-cargar-mas' }) textoCargarMas = 'Cargar más productos';

  override render() {
    return this.modo === 'cargar-mas' ? this.renderCargarMas() : this.renderPaginas();
  }

  private renderCargarMas() {
    const quedan = this.total - this.mostrando;
    return html`<div class="mas">
      ${this.total
        ? html`<p>Mostrando ${this.mostrando} de ${this.total}</p>
            <div class="barra" aria-hidden="true"><i style="width: ${Math.min(100, (this.mostrando / this.total) * 100)}%"></i></div>`
        : nothing}
      ${quedan > 0 || !this.total
        ? html`<button aria-busy=${this.cargando} @click=${this.cargarMas}>
            ${this.cargando ? html`<span class="giro" aria-hidden="true"></span>` : nothing}${this.textoCargarMas}
          </button>`
        : nothing}
    </div>`;
  }

  private renderPaginas() {
    const total = Math.max(1, this.totalPaginas);
    const actual = Math.min(Math.max(1, this.pagina), total);
    if (total === 1) return nothing;
    return html`<nav aria-label="Paginación">
      <ul>
        <li>${this.liga(actual - 1, html`<span class="flecha">${iconoChevronLeft}</span>`, 'Página anterior', actual === 1)}</li>
        ${this.numeros(actual, total).map((n) =>
          n === null
            ? html`<li class="puntos" aria-hidden="true">…</li>`
            : html`<li class=${Math.abs(n - actual) > 1 && n !== 1 && n !== total ? 'lejana' : ''}>
                ${this.liga(n, String(n), `Página ${n}`, false, n === actual)}
              </li>`,
        )}
        <li>${this.liga(actual + 1, html`<span class="flecha">${iconoChevronRight}</span>`, 'Página siguiente', actual === total)}</li>
      </ul>
    </nav>`;
  }

  private liga(n: number, contenido: unknown, etiqueta: string, deshabilitada: boolean, actual = false) {
    return html`<a
      href=${deshabilitada ? nothing : this.href ? this.href.replace('{n}', String(n)) : '#'}
      aria-label=${etiqueta}
      aria-current=${actual ? 'page' : nothing}
      aria-disabled=${deshabilitada ? 'true' : nothing}
      @click=${(e: MouseEvent) => this.ir(e, n, deshabilitada || actual)}
      >${contenido}</a
    >`;
  }

  /** Números a mostrar; `null` = "…". Siempre 1 y la última, y dos vecinos de la actual. */
  private numeros(actual: number, total: number): (number | null)[] {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const lista: (number | null)[] = [1];
    const desde = Math.max(2, Math.min(actual - 2, total - 5));
    const hasta = Math.min(total - 1, Math.max(actual + 2, 6));
    if (desde > 2) lista.push(null);
    for (let n = desde; n <= hasta; n++) lista.push(n);
    if (hasta < total - 1) lista.push(null);
    lista.push(total);
    return lista;
  }

  private ir(evento: MouseEvent, pagina: number, ignorar: boolean) {
    if (this.href && (evento.ctrlKey || evento.metaKey)) return;
    evento.preventDefault();
    if (ignorar) return;
    this.pagina = pagina;
    emitir<DetalleCambioPagina>(this, 'cambio-pagina', { pagina });
  }

  private cargarMas() {
    if (this.cargando) return;
    emitir(this, 'cargar-mas');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-paginacion': LrPaginacion;
  }
}
