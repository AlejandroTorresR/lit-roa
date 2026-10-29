import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, formatearPrecio, iconoChevronDown, iconoX, tokens } from '@lit-roa/base';

export interface OpcionFiltro {
  valor: string;
  etiqueta?: string;
  /** Número de productos con esta opción. */
  conteo?: number;
}

export interface GrupoFiltro {
  id: string;
  titulo: string;
  /** `casillas` (varias), `chips` (varias, en botones) o `rango` (mínimo y máximo). */
  tipo?: 'casillas' | 'chips' | 'rango';
  opciones?: OpcionFiltro[];
  /** Solo `rango`: límites sugeridos (se muestran como placeholder). */
  min?: number;
  max?: number;
  /** Solo `rango`: es un precio (muestra "$"). */
  precio?: boolean;
  /** Empieza cerrado. */
  cerrado?: boolean;
}

/** Valores elegidos: lista de valores por grupo, o `[min, max]` en un rango (`null` = sin límite). */
export type ValoresFiltros = Record<string, string[] | [number | null, number | null]>;

export interface DetalleCambioFiltros {
  valores: ValoresFiltros;
}

export interface OpcionOrden {
  valor: string;
  etiqueta: string;
}

export interface DetalleCambioOrden {
  orden: string;
}

/**
 * Panel de filtros del catálogo: casillas, chips y rangos (por ejemplo de
 * precio), con etiquetas de los filtros activos y "Limpiar todo". Cada
 * grupo se puede plegar. En celular métalo en un `<lr-modal>`.
 *
 * El componente no filtra: avisa con `cambio-filtros` y el sitio pide a la
 * API los productos.
 *
 * @fires cambio-filtros - `detail`: `{ valores }`.
 */
@customElement('lr-filtros')
export class LrFiltros extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        font-size: 0.875rem;
      }
      .activos {
        display: flex;
        flex-wrap: wrap;
        gap: 0.375rem;
        align-items: center;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--_color-borde);
      }
      .activo {
        all: unset;
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.25rem 0.375rem 0.25rem 0.625rem;
        border-radius: 999px;
        background: color-mix(in srgb, var(--_color-primario) 12%, #fff);
        color: var(--_color-primario);
        font-size: 0.8125rem;
        font-weight: 600;
        cursor: pointer;
      }
      .activo:hover {
        background: color-mix(in srgb, var(--_color-primario) 20%, #fff);
      }
      .limpiar {
        all: unset;
        margin-left: 0.25rem;
        color: var(--_color-texto-suave);
        text-decoration: underline;
        font-size: 0.8125rem;
        cursor: pointer;
      }
      .activo:focus-visible,
      .limpiar:focus-visible,
      summary:focus-visible,
      .chip:has(input:focus-visible) {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      details {
        border-bottom: 1px solid var(--_color-borde);
      }
      summary {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0;
        font-weight: 600;
        font-size: 0.9375rem;
        cursor: pointer;
        list-style: none;
        border-radius: 4px;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      summary svg {
        color: var(--_color-texto-suave);
        transition: transform 0.2s;
      }
      details[open] summary svg {
        transform: rotate(180deg);
      }
      .cuantos {
        margin-left: 0.375rem;
        padding: 0 0.375rem;
        border-radius: 999px;
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
        font-size: 0.6875rem;
      }
      .contenido {
        padding-bottom: 1rem;
      }
      .casillas {
        display: grid;
        gap: 0.625rem;
      }
      .casilla {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        cursor: pointer;
      }
      .casilla input {
        width: 1.125rem;
        height: 1.125rem;
        margin: 0;
        accent-color: var(--_color-primario);
      }
      .conteo {
        margin-left: auto;
        color: var(--_color-texto-suave);
        font-size: 0.75rem;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      .chip {
        position: relative;
        display: inline-flex;
        padding: 0.375rem 0.75rem;
        border: 1.5px solid #d1d5db;
        border-radius: 999px;
        cursor: pointer;
      }
      .chip input {
        position: absolute;
        opacity: 0;
        inset: 0;
        margin: 0;
        cursor: pointer;
      }
      .chip:has(input:checked) {
        border-color: var(--_color-primario);
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
      }
      .rango {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .rango label {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 0.25rem;
        height: 2.5rem;
        padding: 0 0.625rem;
        border: 1.5px solid #d1d5db;
        border-radius: calc(var(--_radio) / 1.5);
        color: var(--_color-texto-suave);
      }
      .rango label:focus-within {
        border-color: var(--_color-primario);
      }
      .rango input {
        width: 100%;
        min-width: 0;
        border: 0;
        outline: 0;
        background: transparent;
        font: inherit;
        color: var(--_color-texto);
      }
    `,
  ];

  /** Grupos de filtros. Como atributo, en JSON. */
  @property({ type: Array }) grupos: GrupoFiltro[] = [];

  /** Valores elegidos. Como atributo, en JSON. */
  @property({ type: Object }) valores: ValoresFiltros = {};

  @property() moneda = 'MXN';

  /** Oculta las etiquetas de filtros activos. */
  @property({ type: Boolean, attribute: 'sin-activos' }) sinActivos = false;

  override render() {
    const activos = this.listaActivos();
    return html`
      ${!this.sinActivos && activos.length
        ? html`<div class="activos" aria-label="Filtros aplicados">
            ${activos.map(
              (a) => html`<button class="activo" aria-label="Quitar filtro ${a.texto}" @click=${a.quitar}>${a.texto} ${iconoX}</button>`,
            )}
            <button class="limpiar" @click=${this.limpiar}>Limpiar todo</button>
          </div>`
        : nothing}
      ${this.grupos.map((g) => this.renderGrupo(g))}
    `;
  }

  private renderGrupo(g: GrupoFiltro) {
    const elegidos = this.valores[g.id];
    const cuantos = g.tipo === 'rango' ? (elegidos?.some((v) => v !== null && v !== undefined) ? 1 : 0) : (elegidos?.length ?? 0);
    return html`<details ?open=${!g.cerrado}>
      <summary>
        <span>${g.titulo}${cuantos ? html`<span class="cuantos">${cuantos}</span>` : nothing}</span>
        ${iconoChevronDown}
      </summary>
      <div class="contenido" role="group" aria-label=${g.titulo}>${this.renderContenido(g)}</div>
    </details>`;
  }

  private renderContenido(g: GrupoFiltro) {
    if (g.tipo === 'rango') {
      const [min, max] = (this.valores[g.id] as [number | null, number | null] | undefined) ?? [null, null];
      const prefijo = g.precio ? html`<span aria-hidden="true">$</span>` : nothing;
      return html`<div class="rango">
        <label>${prefijo}<input
            type="number"
            inputmode="numeric"
            aria-label="${g.titulo} mínimo"
            placeholder=${g.min ?? 'Mín'}
            .value=${min === null ? '' : String(min)}
            @change=${(e: Event) => this.cambiarRango(g.id, 0, (e.target as HTMLInputElement).value)}
        /></label>
        <span aria-hidden="true">–</span>
        <label>${prefijo}<input
            type="number"
            inputmode="numeric"
            aria-label="${g.titulo} máximo"
            placeholder=${g.max ?? 'Máx'}
            .value=${max === null ? '' : String(max)}
            @change=${(e: Event) => this.cambiarRango(g.id, 1, (e.target as HTMLInputElement).value)}
        /></label>
      </div>`;
    }
    const elegidos = (this.valores[g.id] as string[] | undefined) ?? [];
    const opciones = g.opciones ?? [];
    if (g.tipo === 'chips') {
      return html`<div class="chips">
        ${opciones.map(
          (o) => html`<label class="chip">
            <input type="checkbox" .checked=${elegidos.includes(o.valor)} @change=${() => this.alternar(g.id, o.valor)} />
            ${o.etiqueta ?? o.valor}${o.conteo !== undefined ? html`&nbsp;<span aria-label="${o.conteo} productos">(${o.conteo})</span>` : nothing}
          </label>`,
        )}
      </div>`;
    }
    return html`<div class="casillas">
      ${opciones.map(
        (o) => html`<label class="casilla">
          <input type="checkbox" .checked=${elegidos.includes(o.valor)} @change=${() => this.alternar(g.id, o.valor)} />
          <span>${o.etiqueta ?? o.valor}</span>
          ${o.conteo !== undefined ? html`<span class="conteo" aria-label="${o.conteo} productos">${o.conteo}</span>` : nothing}
        </label>`,
      )}
    </div>`;
  }

  private listaActivos() {
    const lista: { texto: string; quitar: () => void }[] = [];
    for (const g of this.grupos) {
      const v = this.valores[g.id];
      if (!v) continue;
      if (g.tipo === 'rango') {
        const [min, max] = v as [number | null, number | null];
        if (min === null && max === null) continue;
        const f = (n: number) => (g.precio ? formatearPrecio(n, this.moneda) : String(n));
        const texto =
          min !== null && max !== null ? `${f(min)} – ${f(max)}` : min !== null ? `Desde ${f(min)}` : `Hasta ${f(max!)}`;
        lista.push({ texto: `${g.titulo}: ${texto}`, quitar: () => this.fijar(g.id, undefined) });
      } else {
        for (const valor of v as string[]) {
          const op = g.opciones?.find((o) => o.valor === valor);
          lista.push({ texto: op?.etiqueta ?? valor, quitar: () => this.alternar(g.id, valor) });
        }
      }
    }
    return lista;
  }

  private alternar(id: string, valor: string) {
    const actuales = (this.valores[id] as string[] | undefined) ?? [];
    const nuevos = actuales.includes(valor) ? actuales.filter((v) => v !== valor) : [...actuales, valor];
    this.fijar(id, nuevos.length ? nuevos : undefined);
  }

  private cambiarRango(id: string, lado: 0 | 1, texto: string) {
    const actual = ([...((this.valores[id] as [number | null, number | null] | undefined) ?? [null, null])] as [
      number | null,
      number | null,
    ]);
    actual[lado] = texto === '' ? null : Math.max(0, Number(texto));
    // Si quedan al revés, se intercambian.
    if (actual[0] !== null && actual[1] !== null && actual[0] > actual[1]) actual.reverse();
    this.fijar(id, actual[0] === null && actual[1] === null ? undefined : actual);
  }

  private fijar(id: string, valor: ValoresFiltros[string] | undefined) {
    const valores = { ...this.valores };
    if (valor === undefined) delete valores[id];
    else valores[id] = valor;
    this.valores = valores;
    emitir<DetalleCambioFiltros>(this, 'cambio-filtros', { valores });
  }

  /** Quita todos los filtros. */
  limpiar() {
    this.valores = {};
    emitir<DetalleCambioFiltros>(this, 'cambio-filtros', { valores: {} });
  }
}

/**
 * Selector "Ordenar por" para el catálogo.
 *
 * @fires cambio-orden - `detail`: `{ orden }`.
 */
@customElement('lr-orden')
export class LrOrden extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-flex;
      }
      label {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--_color-texto-suave);
      }
      .caja {
        position: relative;
        display: inline-flex;
        align-items: center;
      }
      select {
        appearance: none;
        height: 2.5rem;
        padding: 0 2.25rem 0 0.875rem;
        border: 1.5px solid #d1d5db;
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-fondo);
        color: var(--_color-texto);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      select:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      svg {
        position: absolute;
        right: 0.75rem;
        pointer-events: none;
        color: var(--_color-texto-suave);
      }
    `,
  ];

  /** Opciones. Como atributo, en JSON. */
  @property({ type: Array }) opciones: OpcionOrden[] = [
    { valor: 'relevancia', etiqueta: 'Más relevantes' },
    { valor: 'precio-asc', etiqueta: 'Precio: menor a mayor' },
    { valor: 'precio-desc', etiqueta: 'Precio: mayor a menor' },
    { valor: 'recientes', etiqueta: 'Más recientes' },
  ];

  @property() orden = 'relevancia';

  @property() etiqueta = 'Ordenar por';

  override render() {
    return html`<label>
      ${this.etiqueta}
      <span class="caja">
        <select @change=${this.alCambiar}>
          ${this.opciones.map((o) => html`<option value=${o.valor} ?selected=${o.valor === this.orden}>${o.etiqueta}</option>`)}
        </select>
        ${iconoChevronDown}
      </span>
    </label>`;
  }

  private alCambiar(evento: Event) {
    this.orden = (evento.target as HTMLSelectElement).value;
    emitir<DetalleCambioOrden>(this, 'cambio-orden', { orden: this.orden });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-filtros': LrFiltros;
    'lr-orden': LrOrden;
  }
}
