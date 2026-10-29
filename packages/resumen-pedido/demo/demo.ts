import '@lit-roa/boton';
import '@lit-roa/resumen-pedido';
import type { DetalleCupon } from '@lit-roa/resumen-pedido';

const registro = document.querySelector('#registro')!;
const resumen = document.querySelector<HTMLElement & Record<string, unknown>>('#resumen')!;

resumen.addEventListener('aplicar-cupon', async (e) => {
  const { codigo } = (e as CustomEvent<DetalleCupon>).detail;
  registro.textContent = `aplicar-cupon → ${codigo}`;
  resumen.errorCupon = '';
  resumen.cuponCargando = true;
  await new Promise((r) => setTimeout(r, 600)); // aquí iría la llamada a la API
  resumen.cuponCargando = false;
  if (codigo === 'CAFE10') {
    resumen.cuponAplicado = codigo;
    resumen.descuento = 52.7;
  } else {
    resumen.errorCupon = 'Ese código no existe o ya venció.';
  }
});
resumen.addEventListener('quitar-cupon', () => {
  registro.textContent = 'quitar-cupon';
  resumen.cuponAplicado = '';
  resumen.descuento = 0;
});
