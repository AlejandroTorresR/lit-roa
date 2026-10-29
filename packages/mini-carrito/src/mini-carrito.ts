import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emitir, estilosBase, iconoShoppingBag, iconoShoppingCart, iconoX, tokens } from '@lit-roa/base';

/**
 * Botón de carrito con contador y panel lateral. El panel muestra lo que
 * pongas en el slot (por ejemplo `<lr-linea-carrito>`) y un pie fijo para el
 * resumen y el botón de pagar.
 *
 * El botón abre el panel solo; si prefieres abrir tu propia página de
 * carrito usa `sin-panel` y escucha `abrir`.
 *
 * @fires abrir - Al tocar el botón (cancelable: `preventDefault()` no abre el panel).
 * @fires cerrar - Al cerrar el panel.
 * @slot - Contenido del panel (líneas del carrito).
 * @slot pie - Parte fija de abajo: resumen y botones.
 * @slot vacio - Se muestra cuando `cantidad` es 0.
 * @slot icono - Reemplaza el ícono del botón.
 */
@customElement('lr-mini-carrito')
export class LrMiniCarrito extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-block;
      }
      .boton {
        all: unset;
        position: relative;
        display: grid;
        place-items: center;
        width: 2.75rem;
        height: 2.75rem;
        border-radius: 999px;
        color: inherit;
        font-size: 1.5rem;
        cursor: pointer;
      }
      .boton:hover {
        background: var(--lr-mini-carrito-hover, rgb(0 0 0 / 0.06));
      }
      .boton:focus-visible {
        outline: 2px solid var(--_color-primario);
      }
      .contador {
        position: absolute;
        top: 0.125rem;
        right: 0.125rem;
        min-width: 1.25rem;
        height: 1.25rem;
        padding: 0 0.3125rem;
        border-radius: 999px;
        background: var(--lr-mini-carrito-contador, var(--_color-primario));
        color: var(--_color-sobre-primario);
        font-size: 0.6875rem;
        font-weight: 700;
        line-height: 1.25rem;
        text-align: center;
      }
      .contador.salta {
        animation: saltar 0.35s ease-out;
      }
      @keyframes saltar {
        40% {
          transform: scale(1.35);
        }
      }

      dialog {
        position: fixed;
        inset: 0 0 0 auto;
        width: min(var(--lr-mini-carrito-ancho, 26rem), 100vw);
        max-width: 100vw;
        height: 100dvh;
        max-height: 100dvh;
        margin: 0;
        padding: 0;
        border: 0;
        background: var(--_color-fondo);
        color: var(--_color-texto);
        font-family: var(--_fuente);
        box-shadow: -10px 0 40px rgb(0 0 0 / 0.18);
      }
      dialog[open] {
        display: flex;
        flex-direction: column;
        animation: deslizar 0.22s ease-out;
      }
      dialog::backdrop {
        background: rgb(17 24 39 / 0.5);
      }
      @keyframes deslizar {
        from {
          transform: translateX(100%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        dialog[open],
        .contador.salta {
          animation: none;
        }
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--_color-borde);
      }
      h2 {
        margin: 0;
        font-size: 1.125rem;
      }
      h2 span {
        color: var(--_color-texto-suave);
        font-weight: 500;
      }
      .cerrar {
        all: unset;
        display: grid;
        place-items: center;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 999px;
        font-size: 1.25rem;
        cursor: pointer;
      }
      .cerrar:hover {
        background: var(--_color-borde);
      }
      .cerrar:focus-visible {
        outline: 2px solid var(--_color-primario);
      }
      .cuerpo {
        flex: 1;
        overflow: auto;
        padding: 0.5rem 1.25rem;
      }
      .vacio {
        display: grid;
        place-items: center;
        gap: 0.75rem;
        height: 100%;
        min-height: 12rem;
        text-align: center;
        color: var(--_color-texto-suave);
      }
      .vacio .icono {
        font-size: 3rem;
        color: var(--_color-borde);
      }
      footer {
        padding: 1rem 1.25rem 1.25rem;
        border-top: 1px solid var(--_color-borde);
        background: var(--lr-mini-carrito-pie, #f9fafb);
      }
      footer[hidden] {
        display: none;
      }
    `,
  ];

  /** Número de piezas en el carrito (se muestra en el contador). */
  @property({ type: Number }) cantidad = 0;

  @property({ type: Boolean, reflect: true }) abierto = false;

  @property() titulo = 'Tu carrito';

  /** El botón solo lanza `abrir`; no hay panel. */
  @property({ type: Boolean, attribute: 'sin-panel' }) sinPanel = false;

  @property({ attribute: 'texto-vacio' }) textoVacio = 'Tu carrito está vacío.';

  /** Ícono del botón: `bolsa` o `carrito`. */
  @property() icono: 'bolsa' | 'carrito' = 'bolsa';

  @query('dialog') private dialogo?: HTMLDialogElement;

  @query('.contador') private contador?: HTMLElement;

  abrir() {
    this.abierto = true;
  }

  cerrar() {
    this.abierto = false;
  }

  override render() {
    const etiqueta = this.cantidad === 1 ? '1 producto' : `${this.cantidad} productos`;
    return html`
      <button class="boton" part="boton" aria-label="${this.titulo}, ${etiqueta}" aria-haspopup="dialog" @click=${this.alTocar}>
        <slot name="icono">${this.icono === 'carrito' ? iconoShoppingCart : iconoShoppingBag}</slot>
        ${this.cantidad > 0
          ? html`<span class="contador" part="contador" aria-hidden="true">${this.cantidad > 99 ? '99+' : this.cantidad}</span>`
          : nothing}
      </button>
      ${this.sinPanel
        ? nothing
        : html`<dialog part="panel" aria-labelledby="titulo" @cancel=${this.alCancelar} @click=${this.alClicFondo}>
            <header>
              <h2 id="titulo">${this.titulo} ${this.cantidad ? html`<span>(${this.cantidad})</span>` : nothing}</h2>
              <button class="cerrar" aria-label="Cerrar" @click=${this.cerrar}>${iconoX}</button>
            </header>
            <div class="cuerpo">
              ${this.cantidad > 0
                ? html`<slot></slot>`
                : html`<div class="vacio">
                    <slot name="vacio"><div><div class="icono">${iconoShoppingBag}</div>${this.textoVacio}</div></slot>
                  </div>`}
            </div>
            <footer ?hidden=${this.cantidad === 0}><slot name="pie"></slot></footer>
          </dialog>`}
    `;
  }

  protected override updated(cambios: PropertyValues<this>) {
    if (cambios.has('cantidad') && cambios.get('cantidad') !== undefined && this.cantidad > (cambios.get('cantidad') ?? 0)) {
      this.contador?.classList.remove('salta');
      void this.contador?.offsetWidth;
      this.contador?.classList.add('salta');
    }
    if (!cambios.has('abierto') || !this.dialogo) return;
    if (this.abierto && !this.dialogo.open) {
      this.dialogo.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!this.abierto && this.dialogo.open) {
      this.dialogo.close();
      document.documentElement.style.overflow = '';
      emitir(this, 'cerrar');
    }
  }

  private alTocar() {
    const sigue = emitir(this, 'abrir');
    if (sigue && !this.sinPanel) this.abrir();
  }

  private alCancelar(evento: Event) {
    evento.preventDefault();
    this.cerrar();
  }

  private alClicFondo(evento: MouseEvent) {
    if (evento.target === this.dialogo) this.cerrar();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-mini-carrito': LrMiniCarrito;
  }
}
