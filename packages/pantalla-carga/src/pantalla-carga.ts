import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, tokens } from '@lit-roa/base';

/** Lo que dura la salida (desvanecido del fondo y crecimiento del logo). */
const SALIDA_MS = 350;

/**
 * Pantalla de carga de todo el sitio: el logo de la tienda late al centro y una barra corre
 * debajo. Se quita con `listo` (o `ocultar()`), y si nunca llega, al pasar `tope-ms` desde que
 * empezó a cargar la página. A los `aviso-ms` muestra `texto`.
 *
 * El logo va como hijo (`<img>`), así se ve antes de que cargue el JavaScript si el sitio pone
 * en su HTML los estilos de `:not(:defined)` del README.
 *
 * @fires lr-pantalla-oculta Cuando terminó de desaparecer. Detalle: `{ porTope: boolean }`.
 */
@customElement('lr-pantalla-carga')
export class LrPantallaCarga extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        --_fondo: var(--lr-pantalla-carga-fondo, var(--_color-fondo));
        --_acento: var(--lr-pantalla-carga-acento, var(--_color-primario));
        --_logo: var(--lr-pantalla-carga-logo, 7.5rem);
        position: fixed;
        inset: 0;
        z-index: var(--lr-pantalla-carga-z, 1000);
        display: grid;
        place-items: center;
        background: var(--_fondo);
        transition:
          opacity ${SALIDA_MS}ms ease,
          visibility ${SALIDA_MS}ms;
      }
      @media (max-width: 600px) {
        :host {
          --_logo: var(--lr-pantalla-carga-logo-celular, 6.5rem);
        }
      }
      :host([hidden]) {
        display: none;
      }
      :host([saliendo]) {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      }
      .centro {
        display: grid;
        justify-items: center;
        gap: 1.375rem;
      }
      .logo {
        width: var(--_logo);
        height: var(--_logo);
        display: grid;
        place-items: center;
        animation: respiro 1.6s ease-in-out infinite;
        transition: transform ${SALIDA_MS}ms ease;
      }
      :host([saliendo]) .logo {
        animation: none;
        transform: scale(1.08);
      }
      ::slotted(img),
      ::slotted(svg) {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        display: block;
      }
      .barra {
        width: calc(var(--_logo) * 0.93);
        height: 4px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--_acento) 14%, transparent);
        overflow: hidden;
        position: relative;
      }
      .barra::after {
        content: '';
        position: absolute;
        inset: 0;
        width: 40%;
        border-radius: 4px;
        background: var(--_acento);
        animation: corre 1.1s ease-in-out infinite;
      }
      .texto {
        min-height: 1.25rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--_color-texto-suave);
        opacity: 0;
        transition: opacity 0.3s;
      }
      .texto.ver {
        opacity: 1;
      }
      @keyframes respiro {
        0%,
        100% {
          transform: scale(0.95);
          opacity: 0.85;
        }
        50% {
          transform: scale(1.03);
          opacity: 1;
        }
      }
      @keyframes corre {
        from {
          transform: translateX(-100%);
        }
        to {
          transform: translateX(250%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .logo,
        .barra::after {
          animation: none;
        }
        .barra::after {
          width: 100%;
          opacity: 0.5;
        }
      }
    `,
  ];

  /** Al ponerse, la pantalla se quita. */
  @property({ type: Boolean, reflect: true }) listo = false;

  /** Mensaje que aparece si la carga tarda más de `aviso-ms`. */
  @property() texto = 'Cargando…';

  /** Milisegundos (desde que empezó a cargar la página) antes de mostrar `texto`. */
  @property({ type: Number, attribute: 'aviso-ms' }) avisoMs = 2500;

  /** Milisegundos (desde que empezó a cargar la página) tras los que se quita sola. 0 = sin tope. */
  @property({ type: Number, attribute: 'tope-ms' }) topeMs = 5000;

  /** Mientras desaparece. */
  @property({ type: Boolean, reflect: true }) saliendo = false;

  @state() private verTexto = false;

  #timers: ReturnType<typeof setTimeout>[] = [];
  #porTope = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'status');
    this.setAttribute('aria-live', 'polite');
    // Los tiempos cuentan desde que empezó a cargar la página, no desde que se registró el componente.
    const ahora = performance.now();
    this.#timers.push(setTimeout(() => (this.verTexto = true), Math.max(0, this.avisoMs - ahora)));
    if (this.topeMs > 0) {
      this.#timers.push(
        setTimeout(() => {
          this.#porTope = true;
          this.ocultar();
        }, Math.max(0, this.topeMs - ahora)),
      );
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#limpiar();
  }

  override updated(cambios: Map<string, unknown>): void {
    if (cambios.has('listo') && this.listo) this.ocultar();
  }

  /** Quita la pantalla con su animación de salida. Llamarla más de una vez no hace nada. */
  ocultar(): void {
    if (this.saliendo || this.hidden) return;
    this.#limpiar();
    this.saliendo = true;
    const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(
      () => {
        this.hidden = true;
        emitir(this, 'lr-pantalla-oculta', { porTope: this.#porTope });
      },
      sinMovimiento ? 0 : SALIDA_MS,
    );
  }

  #limpiar(): void {
    this.#timers.forEach(clearTimeout);
    this.#timers = [];
  }

  override render() {
    return html`<div class="centro" part="centro">
      <div class="logo" part="logo"><slot></slot></div>
      <div class="barra" part="barra" aria-hidden="true"></div>
      <div class="texto ${this.verTexto ? 'ver' : ''}" part="texto">${this.verTexto ? this.texto : ''}</div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-pantalla-carga': LrPantallaCarga;
  }
}
