const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? '')}`);
import '@lit-roa/paginacion';
import type { LrPaginacion } from '@lit-roa/paginacion';

document.addEventListener('cambio-pagina', anotar('cambio-pagina'));
const mas = document.querySelector<LrPaginacion>('#mas')!;
mas.addEventListener('cargar-mas', async (e) => {
  anotar('cargar-mas')(e);
  mas.cargando = true;
  await new Promise((r) => setTimeout(r, 600));
  mas.mostrando = Math.min(mas.total, mas.mostrando + 24);
  mas.cargando = false;
});
