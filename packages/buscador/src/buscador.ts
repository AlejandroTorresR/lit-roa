import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { emitir, estilosBase, formatearPrecio, iconoSearch, iconoX, tokens } from '@lit-roa/base';

export interface Sugerencia {
  texto: string;
  id?: string;
  /** Texto pequeño debajo (ej. categoría). */
  subtitulo?: string;
  imagen?: string;
  precio?: number;
  href?: string;
}

export interface DetalleTexto {
  texto: string;
}

export interface DetalleSugerencia {
  sugerencia: Sugerencia;
}

let contador = 0;

/**
 * Buscador con sugerencias. Mientras la persona escribe lanza
 * `buscar-texto` (con pausa de `espera` ms) para que el sitio pida
 * sugerencias a la API y las ponga en `sugerencias`. Se maneja con flechas,
 * Enter y Esc.
 *
 * @fires buscar-texto - Al escribir (con pausa). `detail`: `{ texto }`.
 * @fires buscar - Al presionar Enter sin sugerencia elegida. `detail`: `{ texto }`.
 * @fires elegir-sugerencia - `detail`: `{ sugerencia }`.
 */
@customElement('lr-buscador')
export class LrBuscador extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        position: relative;
      }
      form {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        height: 2.75rem;
        padding: 0 0.5rem 0 0.875rem;
        border: 1.5px solid var(--lr-buscador-borde, #d1d5db);
        border-radius: var(--lr-buscador-radio, 999px);
        background: var(--_color-fondo);
      }
      form:focus-within {
        border-color: var(--_color-primario);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--_color-primario) 18%, transparent);
      }
      form > svg {
        color: var(--_color-texto-suave);
        font-size: 1.25rem;
      }
      input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 1rem;
      }
      input::-webkit-search-cancel-button {
        display: none;
      }
      .borrar {
        all: unset;
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border-radius: 999px;
        color: var(--_color-texto-suave);
        cursor: pointer;
      }
      .borrar:hover {
        background: #f3f4f6;
      }
      .borrar:focus-visible {
        outline: 2px solid var(--_color-primario);
      }
      .giro {
        width: 1rem;
        height: 1rem;
        border: 2px solid #d1d5db;
        border-right-color: var(--_color-primario);
        border-radius: 50%;
        animation: girar 0.7s linear infinite;
      }
      @keyframes girar {
        to {
          transform: rotate(360deg);
        }
      }
      ul {
        position: absolute;
        z-index: var(--lr-buscador-capa, 50);
        top: calc(100% + 0.375rem);
        left: 0;
        right: 0;
        max-height: min(24rem, 60vh);
        overflow: auto;
        margin: 0;
        padding: 0.375rem;
        list-style: none;
        border: 1px solid var(--_color-borde);
        border-radius: var(--_radio);
        background: var(--_color-fondo);
        box-shadow: 0 12px 30px rgb(0 0 0 / 0.12);
      }
      li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.5rem 0.625rem;
        border-radius: calc(var(--_radio) / 1.5);
        cursor: pointer;
      }
      li[aria-selected='true'] {
        background: #f3f4f6;
      }
      li img {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 6px;
        object-fit: cover;
        background: #f3f4f6;
        flex: none;
      }
      .textos {
        flex: 1;
        min-width: 0;
        display: grid;
      }
      .titulo {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      mark {
        background: none;
        color: inherit;
        font-weight: 700;
      }
      .sub {
        font-size: 0.75rem;
        color: var(--_color-texto-suave);
      }
      .precio {
        font-size: 0.875rem;
        font-weight: 600;
        white-space: nowrap;
      }
      .nada {
        padding: 0.75rem;
        color: var(--_color-texto-suave);
        cursor: default;
      }
      .ver-todo {
        color: var(--_color-primario);
        font-weight: 600;
        font-size: 0.875rem;
      }
    `,
  ];

  @property() valor = '';

  @property() placeholder = 'Buscar productos';

  /** Sugerencias a mostrar (las pone el sitio al recibir `buscar-texto`). */
  @property({ type: Array }) sugerencias: Sugerencia[] = [];

  /** Muestra un indicador mientras el sitio busca. */
  @property({ type: Boolean }) cargando = false;

  /** Milisegundos de pausa antes de lanzar `buscar-texto`. */
  @property({ type: Number }) espera = 250;

  /** Letras mínimas para lanzar `buscar-texto`. */
  @property({ type: Number }) minimo = 2;

  @property() moneda = 'MXN';

  @property({ attribute: 'texto-sin-resultados' }) textoSinResultados = 'Sin resultados para';

  /** Muestra al final "Ver todos los resultados" (lanza `buscar`). */
  @property({ type: Boolean, attribute: 'ver-todo' }) verTodo = false;

  @state() private abierto = false;
  @state() private activo = -1;

  @query('input') private input!: HTMLInputElement;

  private idLista = `lr-buscador-${contador++}`;
  private temporizador?: ReturnType<typeof setTimeout>;
  private ultimoBuscado = '';

  override render() {
    const mostrar = this.abierto && this.valor.trim().length >= this.minimo;
    const sinResultados = mostrar && !this.cargando && this.sugerencias.length === 0 && this.ultimoBuscado === this.valor.trim();
    const conLista = mostrar && (this.sugerencias.length > 0 || sinResultados);
    const idActivo = this.activo >= 0 ? `${this.idLista}-${this.activo}` : nothing;

    return html`
      <form role="search" @submit=${this.alEnviar}>
        ${iconoSearch}
        <input
          type="search"
          role="combobox"
          autocomplete="off"
          enterkeyhint="search"
          aria-label=${this.placeholder}
          aria-expanded=${conLista}
          aria-controls=${this.idLista}
          aria-autocomplete="list"
          aria-activedescendant=${idActivo}
          placeholder=${this.placeholder}
          .value=${this.valor}
          @input=${this.alEscribir}
          @keydown=${this.alTeclear}
          @focus=${() => (this.abierto = true)}
          @blur=${() => setTimeout(() => (this.abierto = false), 150)}
        />
        ${this.cargando ? html`<span class="giro" aria-hidden="true"></span>` : nothing}
        ${this.valor
          ? html`<button type="button" class="borrar" aria-label="Borrar búsqueda" @click=${this.borrar}>${iconoX}</button>`
          : nothing}
      </form>
      <ul id=${this.idLista} role="listbox" aria-label="Sugerencias" ?hidden=${!conLista}>
        ${sinResultados ? html`<li class="nada" role="presentation">${this.textoSinResultados} «${this.valor}»</li>` : nothing}
        ${this.sugerencias.map(
          (s, i) => html`<li
            id="${this.idLista}-${i}"
            role="option"
            aria-selected=${i === this.activo}
            @mousedown=${(e: Event) => e.preventDefault()}
            @mouseenter=${() => (this.activo = i)}
            @click=${() => this.elegir(s)}
          >
            ${s.imagen ? html`<img src=${s.imagen} alt="" loading="lazy" />` : nothing}
            <span class="textos">
              <span class="titulo">${this.resaltar(s.texto)}</span>
              ${s.subtitulo ? html`<span class="sub">${s.subtitulo}</span>` : nothing}
            </span>
            ${s.precio !== undefined ? html`<span class="precio">${formatearPrecio(s.precio, this.moneda)}</span>` : nothing}
          </li>`,
        )}
        ${this.verTodo && this.sugerencias.length
          ? html`<li
              id="${this.idLista}-${this.sugerencias.length}"
              role="option"
              class="ver-todo"
              aria-selected=${this.activo === this.sugerencias.length}
              @mousedown=${(e: Event) => e.preventDefault()}
              @click=${() => this.buscar()}
            >
              Ver todos los resultados de «${this.valor}»
            </li>`
          : nothing}
      </ul>
    `;
  }

  /** Pone el foco en el campo. */
  override focus() {
    this.input?.focus();
  }

  protected override willUpdate(cambios: PropertyValues<this>) {
    // Cuando el sitio responde (sugerencias nuevas o deja de cargar), ya se puede decir "sin resultados".
    if (cambios.has('sugerencias') || (cambios.has('cargando') && !this.cargando)) this.ultimoBuscado = this.ultimoPedido;
  }

  private ultimoPedido = '';

  private resaltar(texto: string) {
    const q = this.valor.trim();
    const i = q ? texto.toLocaleLowerCase('es').indexOf(q.toLocaleLowerCase('es')) : -1;
    if (i < 0) return texto;
    return html`${texto.slice(0, i)}<mark>${texto.slice(i, i + q.length)}</mark>${texto.slice(i + q.length)}`;
  }

  private alEscribir(evento: Event) {
    this.valor = (evento.target as HTMLInputElement).value;
    this.abierto = true;
    this.activo = -1;
    clearTimeout(this.temporizador);
    const texto = this.valor.trim();
    if (texto.length < this.minimo) return;
    this.temporizador = setTimeout(() => {
      this.ultimoPedido = texto;
      emitir<DetalleTexto>(this, 'buscar-texto', { texto });
    }, this.espera);
  }

  private alTeclear(evento: KeyboardEvent) {
    const total = this.sugerencias.length + (this.verTodo && this.sugerencias.length ? 1 : 0);
    if (evento.key === 'ArrowDown' && total) {
      evento.preventDefault();
      this.abierto = true;
      this.activo = (this.activo + 1) % total;
    } else if (evento.key === 'ArrowUp' && total) {
      evento.preventDefault();
      this.activo = this.activo <= 0 ? total - 1 : this.activo - 1;
    } else if (evento.key === 'Escape') {
      if (this.abierto && total) {
        evento.preventDefault();
        this.abierto = false;
        this.activo = -1;
      } else {
        this.borrar();
      }
    }
  }

  private alEnviar(evento: Event) {
    evento.preventDefault();
    const s = this.sugerencias[this.activo];
    if (s) this.elegir(s);
    else this.buscar();
  }

  private buscar() {
    const texto = this.valor.trim();
    if (!texto) return;
    this.abierto = false;
    emitir<DetalleTexto>(this, 'buscar', { texto });
  }

  private elegir(sugerencia: Sugerencia) {
    this.abierto = false;
    this.activo = -1;
    emitir<DetalleSugerencia>(this, 'elegir-sugerencia', { sugerencia });
  }

  private borrar() {
    this.valor = '';
    this.sugerencias = [];
    this.activo = -1;
    clearTimeout(this.temporizador);
    this.input?.focus();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-buscador': LrBuscador;
  }
}
