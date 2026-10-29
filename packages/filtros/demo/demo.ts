const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? '')}`);
import '@lit-roa/filtros';
import type { LrFiltros } from '@lit-roa/filtros';

const f = document.querySelector<LrFiltros>('#filtros')!;
f.grupos = [
  {
    id: 'categoria',
    titulo: 'Categoría',
    opciones: [
      { valor: 'cafe', etiqueta: 'Café', conteo: 24 },
      { valor: 'metodos', etiqueta: 'Métodos de preparación', conteo: 12 },
      { valor: 'tazas', etiqueta: 'Tazas', conteo: 9 },
      { valor: 'accesorios', etiqueta: 'Accesorios', conteo: 15 },
    ],
  },
  {
    id: 'tueste',
    titulo: 'Tueste',
    tipo: 'chips',
    opciones: [{ valor: 'Claro' }, { valor: 'Medio' }, { valor: 'Oscuro' }],
  },
  { id: 'precio', titulo: 'Precio', tipo: 'rango', precio: true, min: 50, max: 2000 },
  { id: 'origen', titulo: 'Origen', cerrado: true, opciones: [{ valor: 'Chiapas' }, { valor: 'Veracruz' }, { valor: 'Oaxaca' }] },
];
f.valores = { tueste: ['Medio'] };
f.addEventListener('cambio-filtros', anotar('cambio-filtros'));
document.querySelector('#orden')!.addEventListener('cambio-orden', anotar('cambio-orden'));
