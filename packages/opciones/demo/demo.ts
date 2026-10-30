const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/opciones';
import type { LrOpciones } from '@lit-roa/opciones';

const entrega = document.querySelector<LrOpciones>('#entrega')!;
entrega.opciones = [
  { valor: 'envio', etiqueta: 'Envío a domicilio', descripcion: 'Llega en 2 a 4 días hábiles', detalle: '$99.00' },
  { valor: 'recoger', etiqueta: 'Recoger en sucursal', descripcion: 'Listo en 2 horas', detalle: 'Gratis' },
];
entrega.addEventListener('change', anotar('change'));

document.querySelector<LrOpciones>('#sucursal')!.opciones = [
  { valor: 'centro', etiqueta: 'Centro', descripcion: '5 Poniente 312' },
  { valor: 'angelopolis', etiqueta: 'Angelópolis', descripcion: 'Blvd. del Niño Poblano 2510' },
  { valor: 'cholula', etiqueta: 'Cholula', descripcion: 'No tiene todo tu carrito', deshabilitada: true },
];

document.querySelector('#formulario')!.addEventListener('submit', (e) => {
  e.preventDefault();
  registro.textContent = `submit → ${JSON.stringify(Object.fromEntries(new FormData(e.target as HTMLFormElement)))}`;
});
