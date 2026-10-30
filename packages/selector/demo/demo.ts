const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/selector';
import type { LrSelector } from '@lit-roa/selector';

const sucursal = document.querySelector<LrSelector>('#sucursal')!;
sucursal.opciones = [
  { valor: 'centro', etiqueta: 'Centro · 5 Poniente 312' },
  { valor: 'angelopolis', etiqueta: 'Angelópolis · Blvd. del Niño Poblano' },
  { valor: 'cholula', etiqueta: 'Cholula (cerrada hoy)', deshabilitada: true },
];
sucursal.addEventListener('change', anotar('change'));

document.querySelector<LrSelector>('#estado')!.opciones = [
  { valor: 'cdmx', etiqueta: 'Ciudad de México', grupo: 'Centro' },
  { valor: 'pue', etiqueta: 'Puebla', grupo: 'Centro' },
  { valor: 'jal', etiqueta: 'Jalisco', grupo: 'Occidente' },
];

document.querySelector('#formulario')!.addEventListener('submit', (e) => {
  e.preventDefault();
  registro.textContent = `submit → ${JSON.stringify(Object.fromEntries(new FormData(e.target as HTMLFormElement)))}`;
});
