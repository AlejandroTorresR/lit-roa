import '@lit-roa/boton';
import { mostrarAviso, type DetalleAccionAviso, type TipoAviso } from '@lit-roa/avisos';

const mensajes: Record<TipoAviso, Parameters<typeof mostrarAviso>[0]> = {
  exito: { tipo: 'exito', titulo: 'Agregado al carrito', mensaje: 'Café de Chiapas 250 g', accion: 'Ver carrito', id: 'carrito' },
  info: { tipo: 'info', mensaje: 'Tu pedido #1042 va en camino.' },
  aviso: { tipo: 'aviso', mensaje: 'Solo quedan 2 piezas de este producto.' },
  error: { tipo: 'error', titulo: 'No se pudo pagar', mensaje: 'Revisa los datos de tu tarjeta.', duracion: 0 },
};
document.querySelectorAll<HTMLElement>('lr-boton[data-tipo]').forEach((b) =>
  b.addEventListener('click', () => mostrarAviso(mensajes[b.dataset.tipo as TipoAviso])),
);
document.addEventListener('accion-aviso', (e) => {
  document.querySelector('#registro')!.textContent = `accion-aviso → ${JSON.stringify((e as CustomEvent<DetalleAccionAviso>).detail)}`;
});
