import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, tokens } from '@lit-roa/base';

export interface ValorVariante {
  valor: string;
  /** Texto visible (por omisión `valor`). */
  etiqueta?: string;
  /** Color CSS para el tipo `colores` (ej. "#7c2d12"). */
  color?: string;
  /** Imagen pequeña en lugar del color. */
  imagen?: string;
  /** `false` = agotado: se ve tachado y no se puede elegir. */
  disponible?: boolean;
}

export interface OpcionVariante {
  /** Nombre de la opción, ej. "Talla" o "Molienda". */
  nombre: string;
  tipo?: 'botones' | 'colores';
  valores: ValorVariante[];
}

export interface DetalleCambioVariante {
  opcion: string;
  valor: string;
  seleccion: Record<string, string>;
  /** `true` si ya hay un valor elegido en todas las opciones. */
  completa: boolean;
}

let contador = 0;

/**
 * Selector de variantes (talla, color, molienda…). Cada opción es un grupo
 * de radio botones accesible con teclado. Los valores agotados se ven
 * tachados.
 *
 * El sitio decide qué valores están disponibles según la selección (por
 * ejemplo, que la talla S no exista en rojo) y actualiza `opciones`.
 *
 * @fires cambio-variante - `detail`: `{ opcion, valor, seleccion, completa }`.
 */
@customElement('lr-variantes')
export class LrVariantes extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: grid;
        gap: 1.25rem;
      }
      fieldset {
        margin: 0;
        padding: 0;
        border: 0;
        min-width: 0;
      }
      legend {
        padding: 0;
        margin-bottom: 0.625rem;
        font-size: 0.875rem;
        font-weight: 600;
      }
      legend span {
        font-weight: 400;
        color: var(--_color-texto-suave);
      }
      .valores {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      label {
        position: relative;
        cursor: pointer;
      }
      input {
        position: absolute;
        opacity: 0;
        inset: 0;
        margin: 0;
        cursor: inherit;
      }
      .boton {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 3rem;
        height: 2.5rem;
        padding: 0 0.875rem;
        border: 1.5px solid #d1d5db;
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-fondo);
        font-size: 0.875rem;
        font-weight: 500;
        transition: border-color 0.12s;
      }
      label:hover .boton {
        border-color: #9ca3af;
      }
      input:checked + .boton {
        border-color: var(--_color-primario);
        box-shadow: inset 0 0 0 1px var(--_color-primario);
        font-weight: 700;
      }
      input:focus-visible + .boton,
      input:focus-visible + .muestra {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .muestra {
        display: block;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 999px;
        border: 2px solid var(--_color-fondo);
        box-shadow: 0 0 0 1.5px #d1d5db;
        background-size: cover;
        background-position: center;
      }
      input:checked + .muestra {
        box-shadow: 0 0 0 2px var(--_color-primario);
      }
      label.agotado {
        cursor: not-allowed;
      }
      .agotado .boton {
        color: #9ca3af;
        background:
          linear-gradient(to top right, transparent calc(50% - 1px), #d1d5db 50%, transparent calc(50% + 1px)),
          #f9fafb;
      }
      .agotado .muestra {
        opacity: 0.45;
      }
      .agotado .muestra::after {
        content: '';
        position: absolute;
        left: 50%;
        top: -2px;
        bottom: -2px;
        width: 2px;
        background: #6b7280;
        transform: rotate(45deg);
      }
      .solo-lectores {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }
    `,
  ];

  /** Opciones y valores. Como atributo, en JSON. */
  @property({ type: Array }) opciones: OpcionVariante[] = [];

  /** Valor elegido por opción, ej. `{ "Talla": "M" }`. Como atributo, en JSON. */
  @property({ type: Object }) seleccion: Record<string, string> = {};

  private prefijo = `lr-variantes-${contador++}`;

  override render() {
    return this.opciones.map((opcion, i) => {
      const elegido = this.seleccion[opcion.nombre];
      const etiquetaElegida = opcion.valores.find((v) => v.valor === elegido);
      return html`<fieldset>
        <legend>
          ${opcion.nombre}${etiquetaElegida ? html`: <span>${etiquetaElegida.etiqueta ?? etiquetaElegida.valor}</span>` : nothing}
        </legend>
        <div class="valores">
          ${opcion.valores.map((v) => {
            const agotado = v.disponible === false;
            const texto = v.etiqueta ?? v.valor;
            const muestra = opcion.tipo === 'colores';
            return html`<label class=${agotado ? 'agotado' : ''} title=${muestra ? texto + (agotado ? ' (agotado)' : '') : nothing}>
              <input
                type="radio"
                name="${this.prefijo}-${i}"
                .value=${v.valor}
                .checked=${elegido === v.valor}
                ?disabled=${agotado}
                aria-label=${muestra || agotado ? `${texto}${agotado ? ', agotado' : ''}` : nothing}
                @change=${() => this.elegir(opcion.nombre, v.valor)}
              />
              ${muestra
                ? html`<span
                    class="muestra"
                    style=${v.imagen ? `background-image: url("${v.imagen}")` : `background: ${v.color ?? '#e5e7eb'}`}
                  ></span>`
                : html`<span class="boton">${texto}</span>`}
            </label>`;
          })}
        </div>
      </fieldset>`;
    });
  }

  private elegir(opcion: string, valor: string) {
    this.seleccion = { ...this.seleccion, [opcion]: valor };
    const completa = this.opciones.every((o) => this.seleccion[o.nombre]);
    emitir<DetalleCambioVariante>(this, 'cambio-variante', { opcion, valor, seleccion: this.seleccion, completa });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-variantes': LrVariantes;
  }
}
