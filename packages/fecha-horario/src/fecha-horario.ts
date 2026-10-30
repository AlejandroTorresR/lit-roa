import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitir, estilosBase, iconoChevronLeft, iconoChevronRight, tokens } from '@lit-roa/base';

export interface DetalleCambioMes {
  /** Mes visible, "2026-11". */
  mes: string;
  /** Primer y último día del mes ("2026-11-01", "2026-11-30"), para pedir los horarios. */
  desde: string;
  hasta: string;
}

export interface DetalleElegirHorario {
  /** Inicio del horario tal como vino en `horarios` (ISO). */
  inicio: string;
  /** Día en la zona horaria, "2026-11-04". */
  fecha: string;
}

export interface DetalleCambioDia {
  fecha: string;
}

const DIAS_SEMANA = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const NOMBRES_DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

const dosDigitos = (n: number) => String(n).padStart(2, '0');
const claveDia = (anio: number, mes: number, dia: number) => `${anio}-${dosDigitos(mes)}-${dosDigitos(dia)}`;

/**
 * Selector de fecha y horario para reservar un servicio o un evento:
 * calendario del mes con los días que tienen lugar y, al elegir un día, sus
 * horarios agrupados en mañana, tarde y noche.
 *
 * Los horarios vienen del sitio (por ejemplo `availableSlots` de la API de
 * Comercios) como inicios en ISO, y se muestran en `zona-horaria`. Al
 * cambiar de mes avisa con `cambio-mes` para que el sitio pida los
 * horarios de ese mes; mientras, pon `cargando`.
 *
 * @fires cambio-mes - `detail`: `{ mes, desde, hasta }`.
 * @fires cambio-dia - `detail`: `{ fecha }`.
 * @fires elegir-horario - `detail`: `{ inicio, fecha }`.
 */
@customElement('lr-fecha-horario')
export class LrFechaHorario extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .contenedor {
        display: grid;
        gap: 1.5rem;
      }
      @container (min-width: 620px) {
        .contenedor {
          grid-template-columns: minmax(0, 20rem) minmax(0, 1fr);
          gap: 2rem;
        }
      }
      .mes {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.75rem;
      }
      .mes h3 {
        margin: 0;
        font-size: 1rem;
        font-weight: 700;
      }
      .mes h3::first-letter {
        text-transform: uppercase;
      }
      .flecha {
        all: unset;
        display: grid;
        place-items: center;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 50%;
        font-size: 1.125rem;
        cursor: pointer;
      }
      .flecha:hover:not(:disabled) {
        background: #f3f4f6;
      }
      .flecha:disabled {
        color: #d1d5db;
        cursor: not-allowed;
      }
      .flecha:focus-visible,
      .dia:focus-visible,
      .hora:focus-visible {
        outline: 2px solid var(--_color-primario);
        outline-offset: 2px;
      }
      .semana,
      .dias {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 0.25rem;
        text-align: center;
      }
      .semana {
        margin-bottom: 0.25rem;
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--_color-texto-suave);
      }
      .dia {
        all: unset;
        position: relative;
        display: grid;
        place-items: center;
        aspect-ratio: 1;
        max-height: 2.75rem;
        border-radius: 50%;
        font-size: 0.875rem;
        font-variant-numeric: tabular-nums;
        color: #c0c4cc;
        cursor: default;
      }
      .dia.libre {
        color: var(--_color-texto);
        font-weight: 600;
        cursor: pointer;
        background: color-mix(in srgb, var(--_color-primario) 8%, transparent);
      }
      .dia.libre:hover {
        background: color-mix(in srgb, var(--_color-primario) 16%, transparent);
      }
      .dia.hoy::after {
        content: '';
        position: absolute;
        bottom: 15%;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: currentColor;
      }
      .dia.elegido {
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
      }
      .titulo-horas {
        margin: 0 0 0.75rem;
        font-size: 1rem;
        font-weight: 700;
      }
      .titulo-horas::first-letter {
        text-transform: uppercase;
      }
      .grupo + .grupo {
        margin-top: 1rem;
      }
      .grupo h4 {
        margin: 0 0 0.5rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--_color-texto-suave);
      }
      .horas {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(5.5rem, 1fr));
        gap: 0.5rem;
      }
      .hora {
        all: unset;
        display: grid;
        place-items: center;
        min-height: 2.5rem;
        padding: 0 0.5rem;
        border: 1.5px solid #d1d5db;
        border-radius: calc(var(--_radio) / 1.5);
        background: var(--_color-fondo);
        font-size: 0.875rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        text-align: center;
        cursor: pointer;
      }
      .hora:hover {
        border-color: var(--_color-primario);
      }
      .hora[aria-pressed='true'] {
        border-color: var(--_color-primario);
        background: var(--_color-primario);
        color: var(--_color-sobre-primario);
      }
      .hora small {
        display: block;
        font-weight: 400;
        font-size: 0.75rem;
        opacity: 0.8;
      }
      .vacio {
        margin: 0;
        padding: 1rem;
        border-radius: calc(var(--_radio) / 1.5);
        background: #f9fafb;
        color: var(--_color-texto-suave);
        font-size: 0.875rem;
      }
      .cargando {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        color: var(--_color-texto-suave);
        font-size: 0.875rem;
      }
      .giro {
        width: 1.125rem;
        height: 1.125rem;
        border-radius: 50%;
        border: 2px solid color-mix(in srgb, var(--_color-primario) 20%, transparent);
        border-top-color: var(--_color-primario);
        animation: girar 0.75s linear infinite;
      }
      @keyframes girar {
        to {
          transform: rotate(360deg);
        }
      }
      .zona {
        margin: 0.75rem 0 0;
        font-size: 0.75rem;
        color: var(--_color-texto-suave);
      }
    `,
  ];

  /** Inicios de los horarios libres, en ISO. Como atributo, en JSON. */
  @property({ type: Array }) horarios: string[] = [];

  /** Horario elegido (uno de `horarios`). */
  @property() valor = '';

  /** Zona horaria IANA de la tienda ("America/Mexico_City"). Por omisión la del navegador. */
  @property({ attribute: 'zona-horaria' }) zonaHoraria = '';

  /** Minutos que dura: muestra también la hora de fin. */
  @property({ type: Number }) duracion?: number;

  /** Mes visible, "2026-11". Por omisión el del horario elegido, el del primero o el actual. */
  @property() mes = '';

  @property({ type: Boolean }) cargando = false;

  /** La semana empieza en lunes en lugar de domingo. */
  @property({ type: Boolean, attribute: 'semana-lunes' }) semanaLunes = false;

  /** Meses hacia adelante que se pueden ver (contando el actual). */
  @property({ type: Number, attribute: 'meses-adelante' }) mesesAdelante = 6;

  @property({ attribute: 'texto-sin-horarios' }) textoSinHorarios = 'No hay horarios disponibles este mes.';

  @property({ attribute: 'texto-elige-dia' }) textoEligeDia = 'Elige un día para ver los horarios.';

  @state() private diaElegido = '';

  private formatoDia?: Intl.DateTimeFormat;
  private formatoHora?: Intl.DateTimeFormat;

  private get zona() {
    return this.zonaHoraria || Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  /** Día ("2026-11-04") y minutos desde la medianoche de un instante, en la zona. */
  private partes(iso: string) {
    this.formatoDia ??= new Intl.DateTimeFormat('en-CA', {
      timeZone: this.zona,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    const p = Object.fromEntries(this.formatoDia.formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
    return { dia: `${p.year}-${p.month}-${p.day}`, minutos: Number(p.hour) * 60 + Number(p.minute) };
  }

  private textoHora(fecha: Date) {
    this.formatoHora ??= new Intl.DateTimeFormat('es-MX', { timeZone: this.zona, hour: 'numeric', minute: '2-digit' });
    return this.formatoHora.format(fecha);
  }

  private get hoy() {
    return this.partes(new Date().toISOString()).dia;
  }

  private get mesVisible() {
    if (this.mes) return this.mes;
    const base = this.valor || this.horarios[0];
    return (base ? this.partes(base).dia : this.hoy).slice(0, 7);
  }

  /** Horarios por día, ya ordenados. */
  private get porDia() {
    const mapa = new Map<string, { inicio: string; minutos: number }[]>();
    for (const inicio of [...this.horarios].sort()) {
      const { dia, minutos } = this.partes(inicio);
      mapa.set(dia, [...(mapa.get(dia) ?? []), { inicio, minutos }]);
    }
    return mapa;
  }

  protected override willUpdate(cambios: PropertyValues<this>) {
    if (cambios.has('zonaHoraria')) {
      this.formatoDia = undefined;
      this.formatoHora = undefined;
    }
    if (cambios.has('valor') && this.valor) this.diaElegido = this.partes(this.valor).dia;
    // Si el día elegido ya no tiene horarios (o es de otro mes), se elige el primero con lugar.
    const dias = this.porDia;
    const mes = this.mesVisible;
    if (!this.diaElegido.startsWith(mes) || !dias.has(this.diaElegido)) {
      const primero = [...dias.keys()].find((d) => d.startsWith(mes));
      if (primero || !this.diaElegido.startsWith(mes)) this.diaElegido = primero ?? '';
    }
  }

  override render() {
    const [anio, mes] = this.mesVisible.split('-').map(Number) as [number, number];
    const dias = this.porDia;
    const hoy = this.hoy;
    const [anioHoy, mesHoy] = hoy.split('-').map(Number) as [number, number];
    const indiceMes = anio * 12 + mes - 1;
    const indiceHoy = anioHoy * 12 + mesHoy - 1;
    const totalDias = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
    const primerDia = new Date(Date.UTC(anio, mes - 1, 1)).getUTCDay();
    const huecos = (primerDia - (this.semanaLunes ? 1 : 0) + 7) % 7;
    const semana = this.semanaLunes ? [...DIAS_SEMANA.slice(1), DIAS_SEMANA[0]] : DIAS_SEMANA;
    const nombreMes = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(Date.UTC(anio, mes - 1, 1)),
    );

    return html`<div class="contenedor" part="contenedor">
      <div class="calendario">
        <div class="mes">
          <button
            class="flecha"
            type="button"
            aria-label="Mes anterior"
            ?disabled=${indiceMes <= indiceHoy}
            @click=${() => this.moverMes(-1)}
          >
            ${iconoChevronLeft}
          </button>
          <h3 aria-live="polite">${nombreMes}</h3>
          <button
            class="flecha"
            type="button"
            aria-label="Mes siguiente"
            ?disabled=${indiceMes >= indiceHoy + this.mesesAdelante - 1}
            @click=${() => this.moverMes(1)}
          >
            ${iconoChevronRight}
          </button>
        </div>
        <div class="semana" aria-hidden="true">${semana.map((d) => html`<span>${d}</span>`)}</div>
        <div class="dias" role="group" aria-label=${`Días de ${nombreMes}`}>
          ${Array.from({ length: huecos }, () => html`<span></span>`)}
          ${Array.from({ length: totalDias }, (_, i) => {
            const clave = claveDia(anio, mes, i + 1);
            const libre = dias.has(clave);
            const nombre = `${NOMBRES_DIAS[(primerDia + i) % 7]} ${i + 1}`;
            return html`<button
              type="button"
              class="dia ${libre ? 'libre' : ''} ${clave === hoy ? 'hoy' : ''} ${clave === this.diaElegido ? 'elegido' : ''}"
              ?disabled=${!libre}
              aria-pressed=${clave === this.diaElegido}
              aria-label=${libre ? nombre : `${nombre}, sin horarios`}
              @click=${() => this.elegirDia(clave)}
            >
              ${i + 1}
            </button>`;
          })}
        </div>
      </div>
      <div class="horarios" aria-live="polite">${this.renderHoras(dias)}</div>
    </div>`;
  }

  private renderHoras(dias: Map<string, { inicio: string; minutos: number }[]>) {
    if (this.cargando) {
      return html`<div class="cargando" role="status"><span class="giro" aria-hidden="true"></span>Buscando horarios…</div>`;
    }
    const hayEnMes = [...dias.keys()].some((d) => d.startsWith(this.mesVisible));
    if (!hayEnMes) return html`<p class="vacio">${this.textoSinHorarios}</p>`;
    const lista = dias.get(this.diaElegido);
    if (!lista) return html`<p class="vacio">${this.textoEligeDia}</p>`;

    const [a, m, d] = this.diaElegido.split('-').map(Number) as [number, number, number];
    const titulo = new Intl.DateTimeFormat('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(a, m - 1, d)));
    const grupos: [string, typeof lista][] = [
      ['Mañana', lista.filter((h) => h.minutos < 12 * 60)],
      ['Tarde', lista.filter((h) => h.minutos >= 12 * 60 && h.minutos < 19 * 60)],
      ['Noche', lista.filter((h) => h.minutos >= 19 * 60)],
    ];
    const zonaPropia = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return html`<h3 class="titulo-horas">${titulo}</h3>
      ${grupos
        .filter(([, horas]) => horas.length)
        .map(
          ([nombre, horas]) => html`<div class="grupo" role="group" aria-label=${nombre}>
            <h4>${nombre}</h4>
            <div class="horas">
              ${horas.map(({ inicio }) => {
                const fecha = new Date(inicio);
                const fin = this.duracion ? new Date(fecha.getTime() + this.duracion * 60_000) : null;
                return html`<button
                  type="button"
                  class="hora"
                  aria-pressed=${inicio === this.valor}
                  @click=${() => this.elegirHorario(inicio)}
                >
                  <span>${this.textoHora(fecha)}${fin ? html`<small>a ${this.textoHora(fin)}</small>` : nothing}</span>
                </button>`;
              })}
            </div>
          </div>`,
        )}
      ${this.zonaHoraria && this.zonaHoraria !== zonaPropia
        ? html`<p class="zona">Horario de la tienda (${this.zonaHoraria.replace(/_/g, ' ')}).</p>`
        : nothing}`;
  }

  private moverMes(paso: number) {
    const [anio, mes] = this.mesVisible.split('-').map(Number) as [number, number];
    const indice = anio * 12 + mes - 1 + paso;
    const nuevoAnio = Math.floor(indice / 12);
    const nuevoMes = (indice % 12) + 1;
    this.mes = `${nuevoAnio}-${dosDigitos(nuevoMes)}`;
    const ultimo = new Date(Date.UTC(nuevoAnio, nuevoMes, 0)).getUTCDate();
    emitir<DetalleCambioMes>(this, 'cambio-mes', {
      mes: this.mes,
      desde: claveDia(nuevoAnio, nuevoMes, 1),
      hasta: claveDia(nuevoAnio, nuevoMes, ultimo),
    });
  }

  private elegirDia(fecha: string) {
    this.diaElegido = fecha;
    emitir<DetalleCambioDia>(this, 'cambio-dia', { fecha });
  }

  private elegirHorario(inicio: string) {
    this.valor = inicio;
    emitir<DetalleElegirHorario>(this, 'elegir-horario', { inicio, fecha: this.partes(inicio).dia });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lr-fecha-horario': LrFechaHorario;
  }
}
