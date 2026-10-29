import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, iconoStar, iconoStarFilled, iconoStarHalfFilled, tokens } from '@lit-roa/base';

export interface DetalleCambioCalificacion {
  valor: number;
}

/**
 * Calificación con estrellas. De solo lectura por omisión (acepta medios,
 * ej. 4.5); con `editable` el comprador elige de 1 a `maximo` con el mouse,
 * el dedo o las flechas del teclado.
 *
 * @fires cambio - Al elegir una calificación. `detail`: `{ valor }`.
 */
@customElement('lr-calificacion')
export class LrCalificacion extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 1.125rem;
        --_c-color: var(--lr-calificacion-color, #f59e0b);
        --_c-vacia: var(--lr-calificacion-vacia, #d1d5db);
      }
      :host([tamano='chico']) {
        font-size: 0.9375rem;
      }
      :host([tamano='grande']) {
        font-size: 1.75rem;
      }
      .estrellas {
        display: inline-flex;
        gap: 0.0625em;
        line-height: 0;
      }
      .llena,
      .media {
        color: var(--_c-color);
      }
      .vacia {
        color: var(--_c-vacia);
      }
      .media {
        position: relative;
      }
      .media .fondo {
        position: absolute;
        inset: 0;
        color: var(--_c-vacia);
      }
      .media .frente {
        position: relative;
      }
      button {
        all: unset;
        display: inline-flex;
        cursor: pointer;
        border-radius: 4px;
        transition: transform 0.1s;
      }
      button:hover {
        transform: scale(1.12);
      }
      .estrellas:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 3px;
        border-radius: 4px;
      }
      .texto {
        font-size: 0.8125rem;
        color: var(--_color-texto-suave);
        line-height: 1;
      }
      .valor {
        font-weight: 700;
        color: var(--_color-texto);
      }
    `,
  ];

  /** Calificación actual, de 0 a `maximo`. Acepta decimales al mostrar. */
  @property({ type: Number }) valor = 0;

  @property({ type: Number }) maximo = 5;

  @property({ type: Boolean, reflect: true }) editable = false;

  /** Número de reseñas; si se indica, se muestra "(128)". */
  @property({ type: Number }) conteo?: number;

  /** Muestra el número de la calificación, ej. "4.5". */
  @property({ type: Boolean, attribute: 'mostrar-valor' }) mostrarValor = false;

  @property({ reflect: true }) tamano: 'chico' | 'mediano' | 'grande' = 'mediano';

  /** Texto accesible del grupo de estrellas en modo editable. */
  @property() etiqueta = 'Calificación';

  @state() private resaltado = 0;

  override render() {
    const mostrado = this.editable && this.resaltado ? this.resaltado : this.valor;
    const estrellas = Array.from({ length: this.maximo }, (_, i) => this.renderEstrella(i + 1, mostrado));
    const texto = html`${this.mostrarValor ? html`<span class="valor">${this.formatear(this.valor)}</span>` : nothing}
    ${this.conteo !== undefined ? html`(${this.conteo.toLocaleString('es-MX')})` : nothing}`;
    const conTexto = this.mostrarValor || this.conteo !== undefined;

    if (!this.editable) {
      const resenas = this.conteo !== undefined ? `, ${this.conteo} reseñas` : '';
      return html`<span class="estrellas" role="img" aria-label="${this.formatear(this.valor)} de ${this.maximo} estrellas${resenas}">
          ${estrellas}
        </span>
        ${conTexto ? html`<span class="texto" aria-hidden="true">${texto}</span>` : nothing}`;
    }

    return html`<span
        class="estrellas"
        role="slider"
        tabindex="0"
        aria-label=${this.etiqueta}
        aria-valuemin="1"
        aria-valuemax=${this.maximo}
        aria-valuenow=${this.valor || nothing}
        aria-valuetext=${this.valor ? `${this.valor} de ${this.maximo} estrellas` : 'Sin calificar'}
        @keydown=${this.alTeclear}
        @mouseleave=${() => (this.resaltado = 0)}
      >
        ${estrellas}
      </span>
      ${conTexto ? html`<span class="texto">${texto}</span>` : nothing}`;
  }

  private renderEstrella(n: number, mostrado: number) {
    const tipo = mostrado >= n - 0.25 ? 'llena' : mostrado >= n - 0.75 ? 'media' : 'vacia';
    const icono =
      tipo === 'media'
        ? html`<span class="fondo">${iconoStarFilled}</span><span class="frente">${iconoStarHalfFilled}</span>`
        : tipo === 'llena'
          ? iconoStarFilled
          : this.editable
            ? iconoStarFilled
            : iconoStar;
    if (!this.editable) return html`<span class=${tipo}>${icono}</span>`;
    return html`<button
      class=${tipo}
      tabindex="-1"
      aria-hidden="true"
      @mouseenter=${() => (this.resaltado = n)}
      @click=${() => this.elegir(n)}
    >
      ${icono}
    </button>`;
  }

  private alTeclear(evento: KeyboardEvent) {
    const actual = Math.round(this.valor) || 0;
    const nuevo =
      evento.key === 'ArrowRight' || evento.key === 'ArrowUp'
        ? actual + 1
        : evento.key === 'ArrowLeft' || evento.key === 'ArrowDown'
          ? actual - 1
          : evento.key === 'Home'
            ? 1
            : evento.key === 'End'
              ? this.maximo
              : null;
    if (nuevo === null) return;
    evento.preventDefault();
    this.elegir(Math.min(this.maximo, Math.max(1, nuevo)));
  }

  private elegir(valor: number) {
    this.resaltado = 0;
    if (valor === this.valor) return;
    this.valor = valor;
    emitir<DetalleCambioCalificacion>(this, 'cambio', { valor });
  }

  private formatear(valor: number) {
    return valor.toLocaleString('es-MX', { maximumFractionDigits: 1 });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-calificacion': LrCalificacion;
  }
}
