const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? '')}`);
import '@lit-roa/variantes';
import type { LrVariantes } from '@lit-roa/variantes';

const v = document.querySelector<LrVariantes>('#variantes')!;
v.opciones = [
  {
    nombre: 'Color',
    tipo: 'colores',
    valores: [
      { valor: 'terracota', etiqueta: 'Terracota', color: '#b45309' },
      { valor: 'negro', etiqueta: 'Negro', color: '#1f2937' },
      { valor: 'crema', etiqueta: 'Crema', color: '#f5f0e6' },
      { valor: 'verde', etiqueta: 'Verde olivo', color: '#4d7c0f', disponible: false },
    ],
  },
  {
    nombre: 'Tamaño',
    valores: [
      { valor: 'ch', etiqueta: 'Chica (250 ml)' },
      { valor: 'm', etiqueta: 'Mediana (350 ml)' },
      { valor: 'g', etiqueta: 'Grande (500 ml)', disponible: false },
    ],
  },
];
v.seleccion = { Color: 'terracota' };
v.addEventListener('cambio-variante', anotar('cambio-variante'));
