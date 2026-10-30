import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { estilosBase, tokens } from '@lit-roa/base';

/**
 * Indicador de carga que gira. Se anuncia a lectores de pantalla con
 * `etiqueta` ("Cargando"). Con `texto` lo muestra a un lado y con
 * `centrado` ocupa todo el ancho, útil mientras carga una página.
 */
@customElement('lr-spinner')
export class LrSpinner extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-flex;
        --_tamano: 1.5rem;
        color: var(--lr-spinner-color, var(--_color-primario));
      }
      :host([tamano='chico']) {
        --_tamano: 1rem;
      }
      :host([tamano='grande']) {
        --_tamano: 2.5rem;
      }
      :host([centrado]) {
        display: flex;
        justify-content: center;
        padding: calc(var(--_espacio) * 2.5) var(--_espacio);
      }
      .contenedor {
        display: inline-flex;
        align-items: center;
        gap: 0.625rem;
      }
      :host([centrado]) .contenedor {
        flex-direction: column;
      }
      .giro {
        width: var(--_tamano);
        height: var(--_tamano);
        border-radius: 50%;
        border: max(2px, calc(var(--_tamano) / 10)) solid color-mix(in srgb, currentColor 20%, transparent);
        border-top-color: currentColor;
        animation: girar 0.75s linear infinite;
      }
      @keyframes girar {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .giro {
          animation-duration: 2s;
        }
      }
      .texto {
        font-size: 0.875rem;
        color: var(--_color-texto-suave);
      }
    `,
  ];

  @property({ reflect: true }) tamano: 'chico' | 'mediano' | 'grande' = 'mediano';

  /** Texto visible junto al indicador. */
  @property() texto = '';

  /** Texto para lectores de pantalla cuando no hay `texto`. */
  @property() etiqueta = 'Cargando';

  @property({ type: Boolean, reflect: true }) centrado = false;

  override render() {
    return html`<span class="contenedor" role="status" aria-label=${this.texto ? nothing : this.etiqueta} part="spinner">
      <span class="giro" aria-hidden="true"></span>
      ${this.texto ? html`<span class="texto">${this.texto}</span>` : nothing}
    </span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-spinner': LrSpinner;
  }
}
