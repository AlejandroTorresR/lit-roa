import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { estilosBase, tokens } from '@lit-roa/base';

export type VarianteEtiqueta = 'neutral' | 'primario' | 'exito' | 'aviso' | 'peligro' | 'info';

/**
 * Etiqueta corta (badge) como "Nuevo", "Oferta" o "Agotado".
 *
 * @slot - Texto de la etiqueta.
 */
@customElement('lr-etiqueta')
export class LrEtiqueta extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: inline-flex;
        --_e-fondo: #f3f4f6;
        --_e-texto: #374151;
      }
      :host([variante='primario']) {
        --_e-fondo: color-mix(in srgb, var(--_color-primario) 14%, #fff);
        --_e-texto: var(--_color-primario);
      }
      :host([variante='exito']) {
        --_e-fondo: #dcfce7;
        --_e-texto: #166534;
      }
      :host([variante='aviso']) {
        --_e-fondo: #fef3c7;
        --_e-texto: #92400e;
      }
      :host([variante='peligro']) {
        --_e-fondo: #fee2e2;
        --_e-texto: #b91c1c;
      }
      :host([variante='info']) {
        --_e-fondo: #dbeafe;
        --_e-texto: #1e40af;
      }
      :host([solida][variante='primario']) {
        --_e-fondo: var(--_color-primario);
        --_e-texto: var(--_color-sobre-primario);
      }
      :host([solida][variante='exito']) {
        --_e-fondo: #16a34a;
        --_e-texto: #fff;
      }
      :host([solida][variante='aviso']) {
        --_e-fondo: #f59e0b;
        --_e-texto: #fff;
      }
      :host([solida][variante='peligro']) {
        --_e-fondo: #dc2626;
        --_e-texto: #fff;
      }
      :host([solida][variante='info']) {
        --_e-fondo: #2563eb;
        --_e-texto: #fff;
      }
      :host([solida][variante='neutral']) {
        --_e-fondo: #374151;
        --_e-texto: #fff;
      }
      span {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.125rem 0.5rem;
        border-radius: 999px;
        background: var(--_e-fondo);
        color: var(--_e-texto);
        font-size: 0.75rem;
        font-weight: 700;
        line-height: 1.4;
        white-space: nowrap;
      }
      :host([tamano='grande']) span {
        padding: 0.25rem 0.75rem;
        font-size: 0.875rem;
      }
      :host([cuadrada]) span {
        border-radius: 0.375rem;
      }
      .punto {
        width: 0.4375rem;
        height: 0.4375rem;
        border-radius: 50%;
        background: currentColor;
      }
    `,
  ];

  @property({ reflect: true }) variante: VarianteEtiqueta = 'neutral';

  /** `chico` (por omisión) o `grande`. */
  @property({ reflect: true }) tamano: 'chico' | 'grande' = 'chico';

  /** Color de fondo lleno en lugar de suave. */
  @property({ type: Boolean, reflect: true }) solida = false;

  /** Esquinas poco redondeadas en lugar de píldora. */
  @property({ type: Boolean, reflect: true }) cuadrada = false;

  /** Muestra un punto de color antes del texto. */
  @property({ type: Boolean }) punto = false;

  override render() {
    return html`<span part="etiqueta">${this.punto ? html`<i class="punto"></i>` : ''}<slot></slot></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-etiqueta': LrEtiqueta;
  }
}
