import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  emitir,
  estilosBase,
  iconoAlertCircle,
  iconoAlertTriangle,
  iconoCircleCheck,
  iconoInfoCircle,
  iconoX,
  tokens,
} from '@lit-roa/base';

export type TipoAviso = 'info' | 'exito' | 'aviso' | 'error';

export type PosicionAvisos =
  | 'arriba-derecha'
  | 'arriba-centro'
  | 'arriba-izquierda'
  | 'abajo-derecha'
  | 'abajo-centro'
  | 'abajo-izquierda';

export interface OpcionesAviso {
  mensaje: string;
  titulo?: string;
  tipo?: TipoAviso;
  /** Milisegundos antes de ocultarse. `0` = no se oculta solo. Por omisión 4000 (6000 si hay acción). */
  duracion?: number;
  /** Texto de un botón de acción, como "Ver carrito" o "Deshacer". */
  accion?: string;
  /** Identificador libre que viaja en `accion-aviso`. */
  id?: string;
}

export interface DetalleAccionAviso {
  id?: string;
  accion: string;
}

interface AvisoActivo extends Required<Pick<OpcionesAviso, 'mensaje' | 'tipo'>> {
  clave: number;
  titulo?: string;
  accion?: string;
  id?: string;
  duracion: number;
  restante: number;
  inicio: number;
  temporizador?: ReturnType<typeof setTimeout>;
  saliendo?: boolean;
}

const iconos = {
  info: iconoInfoCircle,
  exito: iconoCircleCheck,
  aviso: iconoAlertTriangle,
  error: iconoAlertCircle,
};

/**
 * Contenedor de avisos flotantes (toasts). Ponlo una vez en la página, o
 * usa `mostrarAviso()`, que lo crea si no existe.
 *
 * Los avisos se ocultan solos, se pausan mientras el cursor está encima y
 * se anuncian a los lectores de pantalla.
 *
 * @fires accion-aviso - Al tocar el botón de acción. `detail`: `{ id, accion }`.
 */
@customElement('lr-avisos')
export class LrAvisos extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        position: fixed;
        z-index: var(--lr-avisos-capa, 1000);
        display: flex;
        flex-direction: column;
        gap: 0.625rem;
        width: min(24rem, calc(100vw - 2rem));
        margin: 1rem;
        pointer-events: none;
        inset: auto 0 0 auto;
      }
      :host([posicion^='arriba']) {
        top: 0;
        bottom: auto;
        flex-direction: column-reverse;
      }
      :host([posicion$='izquierda']) {
        left: 0;
        right: auto;
      }
      :host([posicion$='centro']) {
        left: 0;
        right: 0;
        margin-inline: auto;
      }
      .aviso {
        pointer-events: auto;
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.875rem 0.875rem 0.875rem 1rem;
        border-radius: var(--_radio);
        background: var(--lr-aviso-fondo, #111827);
        color: var(--lr-aviso-texto, #f9fafb);
        box-shadow: 0 10px 30px rgb(0 0 0 / 0.2);
        font-size: 0.875rem;
        line-height: 1.45;
        animation: entrar 0.2s ease-out;
      }
      .aviso.saliendo {
        animation: salir 0.18s ease-in forwards;
      }
      .icono {
        font-size: 1.25rem;
        margin-top: -1px;
      }
      .info .icono {
        color: #60a5fa;
      }
      .exito .icono {
        color: #4ade80;
      }
      .aviso-tipo .icono {
        color: #fbbf24;
      }
      .error .icono {
        color: #f87171;
      }
      .texto {
        flex: 1;
        min-width: 0;
      }
      strong {
        display: block;
        font-weight: 700;
      }
      button {
        all: unset;
        cursor: pointer;
        border-radius: 6px;
      }
      button:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
      }
      .accion {
        font-weight: 700;
        color: var(--lr-aviso-accion, #fbbf24);
        padding: 0 0.25rem;
        white-space: nowrap;
      }
      .cerrar {
        display: grid;
        place-items: center;
        width: 1.5rem;
        height: 1.5rem;
        opacity: 0.7;
        font-size: 1.1rem;
      }
      .cerrar:hover {
        opacity: 1;
      }
      @keyframes entrar {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
      }
      @keyframes salir {
        to {
          opacity: 0;
          transform: scale(0.96);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .aviso,
        .aviso.saliendo {
          animation: none;
        }
      }
    `,
  ];

  @property({ reflect: true }) posicion: PosicionAvisos = 'abajo-derecha';

  /** Máximo de avisos visibles; los más viejos se quitan. */
  @property({ type: Number }) maximo = 4;

  @property({ attribute: 'etiqueta-cerrar' }) etiquetaCerrar = 'Cerrar aviso';

  @state() private avisos: AvisoActivo[] = [];

  private siguiente = 0;

  /** Muestra un aviso. Devuelve una función para quitarlo antes de tiempo. */
  mostrar(opciones: OpcionesAviso | string): () => void {
    const o = typeof opciones === 'string' ? { mensaje: opciones } : opciones;
    const duracion = o.duracion ?? (o.accion ? 6000 : 4000);
    const aviso: AvisoActivo = {
      clave: this.siguiente++,
      mensaje: o.mensaje,
      titulo: o.titulo,
      tipo: o.tipo ?? 'info',
      accion: o.accion,
      id: o.id,
      duracion,
      restante: duracion,
      inicio: 0,
    };
    this.avisos = [...this.avisos, aviso].slice(-this.maximo);
    this.programar(aviso);
    return () => this.quitar(aviso.clave);
  }

  /** Quita todos los avisos. */
  limpiar() {
    this.avisos.forEach((a) => clearTimeout(a.temporizador));
    this.avisos = [];
  }

  override render() {
    // La región existe desde el inicio para que los lectores de pantalla anuncien lo que entra.
    return html`<div role="region" aria-label="Avisos" aria-live="polite" style="display: contents">
      ${this.avisos.map((a) => this.renderAviso(a))}
    </div>`;
  }

  private renderAviso(a: AvisoActivo) {
    const claseTipo = a.tipo === 'aviso' ? 'aviso-tipo' : a.tipo;
    return html`<div
      class="aviso ${claseTipo} ${a.saliendo ? 'saliendo' : ''}"
      part="aviso"
      @mouseenter=${() => this.pausar(a)}
      @mouseleave=${() => this.programar(a)}
      @focusin=${() => this.pausar(a)}
      @focusout=${() => this.programar(a)}
    >
      <span class="icono">${iconos[a.tipo]}</span>
      <div class="texto">${a.titulo ? html`<strong>${a.titulo}</strong>` : nothing}${a.mensaje}</div>
      ${a.accion ? html`<button class="accion" @click=${() => this.alAccion(a)}>${a.accion}</button>` : nothing}
      <button class="cerrar" aria-label=${this.etiquetaCerrar} @click=${() => this.quitar(a.clave)}>${iconoX}</button>
    </div>`;
  }

  private programar(a: AvisoActivo) {
    clearTimeout(a.temporizador);
    if (!a.duracion) return;
    a.inicio = Date.now();
    a.temporizador = setTimeout(() => this.quitar(a.clave), a.restante);
  }

  private pausar(a: AvisoActivo) {
    if (!a.duracion || !a.temporizador) return;
    clearTimeout(a.temporizador);
    a.temporizador = undefined;
    a.restante = Math.max(1000, a.restante - (Date.now() - a.inicio));
  }

  private quitar(clave: number) {
    const aviso = this.avisos.find((a) => a.clave === clave);
    if (!aviso || aviso.saliendo) return;
    clearTimeout(aviso.temporizador);
    aviso.saliendo = true;
    this.requestUpdate();
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => (this.avisos = this.avisos.filter((a) => a.clave !== clave)), reducir ? 0 : 180);
  }

  private alAccion(a: AvisoActivo) {
    emitir<DetalleAccionAviso>(this, 'accion-aviso', { id: a.id, accion: a.accion! });
    this.quitar(a.clave);
  }
}

/**
 * Muestra un aviso usando el primer `<lr-avisos>` de la página, o crea uno
 * al final de `<body>` si no hay.
 */
export function mostrarAviso(opciones: OpcionesAviso | string): () => void {
  let contenedor = document.querySelector('lr-avisos');
  if (!contenedor) {
    contenedor = document.createElement('lr-avisos');
    document.body.append(contenedor);
  }
  return contenedor.mostrar(opciones);
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-avisos': LrAvisos;
  }
}
