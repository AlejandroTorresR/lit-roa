import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { estilosBase, iconoMenu2, tokens, iconoUser, iconoShoppingCart } from '@lit-roa/base';

/**
 * TODO: describe el componente.
 */
@customElement('lr-custom-header')
export class LrCustomHeader extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
      }

      .bg-header {
        background-color: #292929;
        color: white;
        padding: var(--_espacio);
        height: 80px;
      }

      .d-flex {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .me-2 {
        margin-right: var(--_espacio);
      }

      .bg-header svg {
        font-size: 1.5rem;
      }

      .btn {
        background-color: transparent;
        border: none;
        color: white;
        cursor: pointer;
      }
    `,
  ];

  @property() titulo = 'lr-custom-header';

  override render() {
    return html`
      <div class="bg-header d-flex">
        <span class="btn">${iconoMenu2}</span>
        <div class="d-flex">
          <button class="btn me-2">Productos</button>
          <span class="btn me-2">${iconoUser}</span>
          <div class="btn d-flex">
            <span>${iconoShoppingCart}</span>
            <span>0</span>
          </div>
        </div>
      </div>
      `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-custom-header': LrCustomHeader;
  }
}
