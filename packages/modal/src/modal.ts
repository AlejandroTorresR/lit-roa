import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { emitir, estilosBase, iconoX, tokens } from '@lit-roa/base';

export type MotivoCierre = 'boton' | 'escape' | 'fondo' | 'programa';

export interface DetalleCerrar {
  motivo: MotivoCierre;
}

/**
 * Ventana modal sobre la página. Usa `<dialog>` nativo: atrapa el foco,
 * se cierra con Esc y queda encima de todo. Bloquea el scroll de la página
 * mientras está abierta.
 *
 * Ábrela con el atributo `abierto` o con `abrir()`. Al cerrarse (por el
 * botón, Esc o un clic en el fondo) quita `abierto` y lanza `cerrar`.
 *
 * @fires abrir - Al abrirse.
 * @fires cerrar - Al cerrarse. `detail`: `{ motivo }`. Cancelable: con
 *   `preventDefault()` la modal sigue abierta (salvo `motivo: "programa"`).
 * @slot - Contenido.
 * @slot titulo - Reemplaza el texto de `titulo`.
 * @slot pie - Botones de acción, alineados a la derecha.
 */
@customElement('lr-modal')
export class LrModal extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: contents;
      }
      dialog {
        width: min(var(--_ancho), calc(100vw - 2rem));
        max-height: calc(100dvh - 2rem);
        margin: auto;
        padding: 0;
        border: 0;
        border-radius: var(--_radio);
        background: var(--_color-fondo);
        color: var(--_color-texto);
        font-family: var(--_fuente);
        box-shadow: 0 20px 50px rgb(0 0 0 / 0.25);
        overflow: hidden;
        --_ancho: var(--lr-modal-ancho, 32rem);
      }
      dialog[open] {
        display: flex;
        flex-direction: column;
        animation: entrar 0.18s ease-out;
      }
      dialog::backdrop {
        background: var(--lr-modal-fondo, rgb(17 24 39 / 0.55));
        animation: aparecer 0.18s ease-out;
      }
      :host([tamano='chico']) dialog {
        --_ancho: var(--lr-modal-ancho, 24rem);
      }
      :host([tamano='grande']) dialog {
        --_ancho: var(--lr-modal-ancho, 48rem);
      }
      :host([tamano='completo']) dialog {
        width: 100vw;
        max-width: 100vw;
        height: 100dvh;
        max-height: 100dvh;
        border-radius: 0;
      }
      header {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1.25rem 1.25rem 0;
      }
      h2 {
        flex: 1;
        margin: 0;
        font-size: 1.125rem;
        font-weight: 700;
        line-height: 1.35;
      }
      .cerrar {
        all: unset;
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        margin: -0.25rem -0.375rem 0 0;
        border-radius: 999px;
        color: var(--_color-texto-suave);
        font-size: 1.25rem;
        cursor: pointer;
      }
      .cerrar:hover {
        background: var(--_color-borde);
        color: var(--_color-texto);
      }
      .cerrar:focus-visible {
        outline: 2px solid var(--_color-primario);
      }
      .cuerpo {
        flex: 1;
        overflow: auto;
        padding: 1rem 1.25rem 1.25rem;
        line-height: 1.55;
      }
      footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 0.875rem 1.25rem;
        border-top: 1px solid var(--_color-borde);
      }
      footer[hidden] {
        display: none;
      }
      @media (max-width: 480px) {
        :host(:not([tamano='chico'])) dialog {
          width: 100vw;
          max-width: 100vw;
          max-height: 92dvh;
          margin: auto 0 0;
          border-radius: var(--_radio) var(--_radio) 0 0;
        }
        footer ::slotted(*) {
          flex: 1;
        }
      }
      @keyframes entrar {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.98);
        }
      }
      @keyframes aparecer {
        from {
          opacity: 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        dialog[open],
        dialog::backdrop {
          animation: none;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) abierto = false;

  @property() titulo = '';

  /** `chico`, `mediano` (por omisión), `grande` o `completo`. */
  @property({ reflect: true }) tamano: 'chico' | 'mediano' | 'grande' | 'completo' = 'mediano';

  /** Oculta el botón de cerrar (Esc y el fondo siguen cerrando salvo `sin-cerrar-fondo`). */
  @property({ type: Boolean, attribute: 'sin-boton-cerrar' }) sinBotonCerrar = false;

  /** Un clic en el fondo oscuro no la cierra. */
  @property({ type: Boolean, attribute: 'sin-cerrar-fondo' }) sinCerrarFondo = false;

  @property({ attribute: 'etiqueta-cerrar' }) etiquetaCerrar = 'Cerrar';

  @query('dialog') private dialogo!: HTMLDialogElement;

  private conPie = false;

  /** Abre la modal. */
  abrir() {
    this.abierto = true;
  }

  /** Cierra la modal (lanza `cerrar` con `motivo: "programa"`). */
  cerrar() {
    this.intentarCerrar('programa');
  }

  override render() {
    return html`
      <dialog
        part="dialogo"
        aria-labelledby="titulo"
        @cancel=${this.alCancelar}
        @click=${this.alClicFondo}
      >
        <header>
          <h2 id="titulo"><slot name="titulo">${this.titulo}</slot></h2>
          ${this.sinBotonCerrar
            ? nothing
            : html`<button class="cerrar" aria-label=${this.etiquetaCerrar} @click=${() => this.intentarCerrar('boton')}>
                ${iconoX}
              </button>`}
        </header>
        <div class="cuerpo" part="cuerpo"><slot></slot></div>
        <footer part="pie" ?hidden=${!this.conPie}>
          <slot name="pie" @slotchange=${this.revisarPie}></slot>
        </footer>
      </dialog>
    `;
  }

  protected override updated(cambios: PropertyValues<this>) {
    if (!cambios.has('abierto')) return;
    if (this.abierto && !this.dialogo.open) {
      this.dialogo.showModal();
      document.documentElement.style.overflow = 'hidden';
      emitir(this, 'abrir');
    } else if (!this.abierto && this.dialogo.open) {
      this.dialogo.close();
      document.documentElement.style.overflow = '';
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (this.abierto) document.documentElement.style.overflow = '';
  }

  private intentarCerrar(motivo: MotivoCierre) {
    if (!this.abierto) return;
    const sigue = emitir<DetalleCerrar>(this, 'cerrar', { motivo });
    if (sigue || motivo === 'programa') this.abierto = false;
  }

  private alCancelar(evento: Event) {
    // Esc: el dialog se cerraría solo; lo controlamos para poder cancelarlo.
    evento.preventDefault();
    this.intentarCerrar('escape');
  }

  private alClicFondo(evento: MouseEvent) {
    if (this.sinCerrarFondo || evento.target !== this.dialogo) return;
    // El clic cae en el propio <dialog> solo cuando es fuera de su caja (el fondo).
    const caja = this.dialogo.getBoundingClientRect();
    const dentro =
      evento.clientX >= caja.left && evento.clientX <= caja.right && evento.clientY >= caja.top && evento.clientY <= caja.bottom;
    if (!dentro) this.intentarCerrar('fondo');
  }

  private revisarPie(evento: Event) {
    this.conPie = (evento.target as HTMLSlotElement).assignedNodes({ flatten: true }).length > 0;
    this.requestUpdate();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-modal': LrModal;
  }
}
