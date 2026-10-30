const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/fecha-horario';
import type { DetalleCambioMes, LrFechaHorario } from '@lit-roa/fecha-horario';

/** Simula la API: horarios de 10:00 a 19:00 cada hora, de martes a sábado. */
function horariosDe(desde: string, hasta: string) {
  const lista: string[] = [];
  const fin = new Date(`${hasta}T23:59:00-06:00`);
  for (let d = new Date(`${desde}T00:00:00-06:00`); d <= fin; d = new Date(d.getTime() + 86_400_000)) {
    const dia = new Date(d.getTime() - 6 * 3_600_000).getUTCDay();
    if (dia === 0 || dia === 1 || d.getTime() < Date.now()) continue;
    for (const hora of [10, 11, 12, 13, 16, 17, 18, 19]) {
      if ((d.getUTCDate() + hora) % 5 === 0) continue; // algunos ya apartados
      lista.push(new Date(d.getTime() + hora * 3_600_000).toISOString());
    }
  }
  return lista;
}

for (const id of ['#agenda', '#angosto']) {
  const agenda = document.querySelector<LrFechaHorario>(id)!;
  const hoy = new Date();
  const mes = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`;
  const ultimo = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  agenda.horarios = horariosDe(`${mes}-01`, `${mes}-${ultimo}`);
  agenda.addEventListener('cambio-mes', (e) => {
    anotar('cambio-mes')(e);
    const { desde, hasta } = (e as CustomEvent<DetalleCambioMes>).detail;
    agenda.cargando = true;
    setTimeout(() => {
      agenda.horarios = horariosDe(desde, hasta);
      agenda.cargando = false;
    }, 600);
  });
  agenda.addEventListener('cambio-dia', anotar('cambio-dia'));
  agenda.addEventListener('elegir-horario', anotar('elegir-horario'));
}
