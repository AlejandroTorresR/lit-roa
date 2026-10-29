import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, iconoCheck, tokens } from '@lit-roa/base';

export interface Paso {
  titulo: string;
  descripcion?: string;
}

export interface DetalleCambioPaso {
  indice: number;
  paso: Paso;
}

/**
 * Pasos del checkout (stepper). Los pasos anteriores al actual quedan
 * marcados y se pueden tocar para regresar. En pantallas angostas muestra
 * "Paso 2 de 4" con una barra de avance.
 *
 * @fires cambio-paso - Al tocar un paso ya hecho. `detail`: `{ indice, paso }`.
 *   El componente no cambia `actual`: lo hace el sitio.
 */
@customElement('lr-pasos')
export class LrPasos extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      ol {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      li {
        flex: 1;
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        min-width: 0;
      }
      li:not(:first-child)::before {
        content: '';
        position: absolute;
        top: 1rem;
        right: calc(50% + 1.25rem);
        left: calc(-50% + 1.25rem);
        height: 2px;
        background: var(--_color-borde);
      }
      li.hecho::before,
      li.actual::before {
        background: var(--_color-primario);
      }
      .marca {
        all: unset;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        max-width: 100%;
      }
      button.marca {
        cursor: pointer;
      }
      button.marca:hover .titulo {
        text-decoration: underline;
      }
      button.marca:focus-visible .circulo {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .circulo {
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border-radius: 999px;
        border: 2px solid var(--_color-borde);
        background: var(--_color-fondo);
        color: var(--_color-texto-suave);
        font-size: 0.875rem;
        font-weight: 700;
      }
      .hecho .circulo {
        border-color: var(--_color-primario);
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
        font-size: 1rem;
      }
      .actual .circulo {
        border-color: var(--_color-primario);
        color: var(--_color-primario);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--_color-primario) 18%, transparent);
      }
      .titulo {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--_color-texto-suave);
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .hecho .titulo,
      .actual .titulo {
        color: var(--_color-texto);
      }
      .descripcion {
        font-size: 0.75rem;
        color: var(--_color-texto-suave);
        margin-top: -0.25rem;
      }
      .compacto {
        display: none;
      }
      @container (max-width: 520px) {
        ol {
          display: none;
        }
        .compacto {
          display: grid;
          gap: 0.5rem;
        }
      }
      .compacto .arriba {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 1rem;
        font-size: 0.875rem;
      }
      .compacto strong {
        font-size: 1rem;
      }
      .compacto span {
        color: var(--_color-texto-suave);
        white-space: nowrap;
      }
      .barra {
        height: 6px;
        border-radius: 999px;
        background: var(--_color-borde);
        overflow: hidden;
      }
      .barra i {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: var(--_color-primario);
        transition: width 0.3s;
      }
      .regresar {
        all: unset;
        justify-self: start;
        font-size: 0.8125rem;
        color: var(--_color-primario);
        cursor: pointer;
      }
      .regresar:focus-visible {
        outline: 2px solid var(--_color-primario);
      }
    `,
  ];

  /** Pasos: textos o `{ titulo, descripcion }`. Como atributo, en JSON. */
  @property({ type: Array }) pasos: (Paso | string)[] = [];

  /** Índice del paso actual, desde 0. */
  @property({ type: Number }) actual = 0;

  /** Los pasos hechos no se pueden tocar. */
  @property({ type: Boolean, attribute: 'sin-regresar' }) sinRegresar = false;

  override render() {
    const pasos = this.pasos.map((p) => (typeof p === 'string' ? { titulo: p } : p));
    const actual = Math.min(Math.max(0, this.actual), pasos.length - 1);
    const anterior = pasos[actual - 1];
    return html`
      <nav aria-label="Pasos de la compra">
        <ol>
          ${pasos.map((p, i) => {
            const estado = i < actual ? 'hecho' : i === actual ? 'actual' : 'pendiente';
            const contenido = html`<span class="circulo">${estado === 'hecho' ? iconoCheck : i + 1}</span>
              <span class="titulo">${p.titulo}</span>
              ${p.descripcion ? html`<span class="descripcion">${p.descripcion}</span>` : nothing}`;
            return html`<li class=${estado} aria-current=${estado === 'actual' ? 'step' : nothing}>
              ${estado === 'hecho' && !this.sinRegresar
                ? html`<button class="marca" aria-label="${p.titulo} (hecho), regresar" @click=${() => this.elegir(i, p)}>
                    ${contenido}
                  </button>`
                : html`<span class="marca">${contenido}</span>`}
            </li>`;
          })}
        </ol>
        <div class="compacto">
          <div class="arriba">
            <strong>${pasos[actual]?.titulo ?? ''}</strong>
            <span>Paso ${actual + 1} de ${pasos.length}</span>
          </div>
          <div class="barra"><i style="width: ${((actual + 1) / Math.max(1, pasos.length)) * 100}%"></i></div>
          ${anterior && !this.sinRegresar
            ? html`<button class="regresar" @click=${() => this.elegir(actual - 1, anterior)}>
                ← ${anterior.titulo}
              </button>`
            : nothing}
        </div>
      </nav>
    `;
  }

  private elegir(indice: number, paso: Paso) {
    emitir<DetalleCambioPaso>(this, 'cambio-paso', { indice, paso });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-pasos': LrPasos;
  }
}
