import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronRight, tokens } from '@lit-roa/base';

export interface Miga {
  texto: string;
  href?: string;
  id?: string;
}

export interface DetalleClicMiga {
  miga: Miga;
  indice: number;
}

/**
 * Migas de pan (breadcrumbs): Inicio › Café › Café de Chiapas. La última es
 * la página actual. En celular se recortan las del medio con "…".
 *
 * @fires clic-miga - `detail`: `{ miga, indice }`. El sitio navega.
 */
@customElement('lr-migas')
export class LrMigas extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        font-size: 0.8125rem;
        container-type: inline-size;
      }
      ol {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      li {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        min-width: 0;
        color: var(--_color-texto-suave);
      }
      li svg {
        flex: none;
        color: #9ca3af;
      }
      a {
        color: inherit;
        text-decoration: none;
        border-radius: 3px;
      }
      a:hover {
        color: var(--_color-texto);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      a:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      [aria-current='page'] {
        color: var(--_color-texto);
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 40ch;
      }
      .recorte {
        display: none;
      }
      @container (max-width: 480px) {
        li.medio {
          display: none;
        }
        .recorte {
          display: inline-flex;
        }
        [aria-current='page'] {
          max-width: 22ch;
        }
      }
    `,
  ];

  /** Migas en orden. Como atributo, en JSON. */
  @property({ type: Array }) migas: Miga[] = [];

  @property() etiqueta = 'Ruta de navegación';

  override render() {
    const total = this.migas.length;
    return html`<nav aria-label=${this.etiqueta}>
      <ol>
        ${this.migas.map((m, i) => {
          const ultima = i === total - 1;
          const medio = i > 0 && i < total - 2;
          return html`${i === 1 && total > 3 ? html`<li class="recorte" aria-hidden="true">… ${iconoChevronRight}</li>` : nothing}
            <li class=${medio ? 'medio' : ''}>
              ${ultima
                ? html`<span aria-current="page">${m.texto}</span>`
                : html`<a href=${m.href || '#'} @click=${(e: MouseEvent) => this.alClic(e, m, i)}>${m.texto}</a>${iconoChevronRight}`}
            </li>`;
        })}
      </ol>
    </nav>`;
  }

  private alClic(evento: MouseEvent, miga: Miga, indice: number) {
    if (miga.href && (evento.ctrlKey || evento.metaKey)) return;
    evento.preventDefault();
    emitir<DetalleClicMiga>(this, 'clic-miga', { miga, indice });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-migas': LrMigas;
  }
}
