import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@lit-roa/fecha-horario';
import type { DetalleCambioMes, LrFechaHorario } from '@lit-roa/fecha-horario';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

/** Simula la API: horarios de martes a sábado, con algunos ya apartados. */
function horariosDe(desde: string, hasta: string) {
  const lista: string[] = [];
  const fin = new Date(`${hasta}T23:59:00-06:00`);
  for (let d = new Date(`${desde}T00:00:00-06:00`); d <= fin; d = new Date(d.getTime() + 86_400_000)) {
    const dia = new Date(d.getTime() - 6 * 3_600_000).getUTCDay();
    if (dia === 0 || dia === 1 || d.getTime() < Date.now()) continue;
    for (const hora of [10, 11, 12, 13, 16, 17, 18, 19]) {
      if ((d.getUTCDate() + hora) % 5 === 0) continue;
      lista.push(new Date(d.getTime() + hora * 3_600_000).toISOString());
    }
  }
  return lista;
}

function horariosDelMes() {
  const hoy = new Date();
  const mes = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`;
  const ultimo = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  return horariosDe(`${mes}-01`, `${mes}-${ultimo}`);
}

/** Al cambiar de mes pide los horarios a la "API". */
function alCambiarMes(e: Event) {
  const agenda = e.currentTarget as LrFechaHorario;
  const { desde, hasta } = (e as CustomEvent<DetalleCambioMes>).detail;
  agenda.cargando = true;
  setTimeout(() => {
    agenda.horarios = horariosDe(desde, hasta);
    agenda.cargando = false;
  }, 600);
}

const meta: Meta = {
  title: 'Formularios/Fecha y horario',
  id: 'fecha-horario',
  component: 'lr-fecha-horario',
  parameters: docsDe(paquete, 'lr-fecha-horario'),
  args: { zonaHoraria: 'America/Mexico_City', duracion: 60, semanaLunes: false },
  render: (args) => html`<div class="tarjeta">
    <lr-fecha-horario
      zona-horaria=${args.zonaHoraria}
      duracion=${args.duracion}
      ?semana-lunes=${args.semanaLunes}
      ?cargando=${args.cargando}
      .horarios=${horariosDelMes()}
      @cambio-mes=${alCambiarMes}
    ></lr-fecha-horario>
  </div>`,
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Angosto: Historia = {
  name: 'En espacio angosto, semana desde lunes',
  render: () => html`<div class="tarjeta" style="max-width: 380px">
    <lr-fecha-horario zona-horaria="America/Mexico_City" semana-lunes .horarios=${horariosDelMes()} @cambio-mes=${alCambiarMes}></lr-fecha-horario>
  </div>`,
};

export const SinHorarios: Historia = {
  name: 'Sin horarios',
  render: () => html`<div class="tarjeta" style="max-width: 480px">
    <lr-fecha-horario zona-horaria="America/Mexico_City"></lr-fecha-horario>
  </div>`,
};
