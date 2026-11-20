import '@lit-roa/custom-header';
import '@lit-roa/barra-anuncio';
import type { LigaHeader } from '@lit-roa/custom-header';

const header = document.querySelector('lr-custom-header')!;

const ligas: LigaHeader[] = [
  { texto: 'Inicio', href: '/' },
  {
    texto: 'Café',
    href: '/cafe',
    columnas: [
      { titulo: 'Por tipo', ligas: [{ texto: 'Grano entero', href: '/cafe/grano' }, { texto: 'Molido', href: '/cafe/molido' }, { texto: 'Cápsulas', href: '/cafe/capsulas' }, { texto: 'Descafeinado', href: '/cafe/descafeinado' }] },
      { titulo: 'Por origen', ligas: [{ texto: 'Chiapas', href: '/cafe/chiapas' }, { texto: 'Veracruz', href: '/cafe/veracruz' }, { texto: 'Oaxaca', href: '/cafe/oaxaca' }] },
      { titulo: 'Por tueste', ligas: [{ texto: 'Claro', href: '/cafe/claro' }, { texto: 'Medio', href: '/cafe/medio' }, { texto: 'Oscuro', href: '/cafe/oscuro' }] },
    ],
    promo: { titulo: 'Nueva cosecha de Chiapas', texto: 'Tueste medio · notas a chocolate', href: '/cafe/chiapas', id: 'promo-chiapas' },
  },
  {
    texto: 'Accesorios',
    href: '/accesorios',
    hijos: [{ texto: 'Prensas francesas', href: '/accesorios/prensas' }, { texto: 'Molinos', href: '/accesorios/molinos' }, { texto: 'Tazas', href: '/accesorios/tazas' }],
  },
  { texto: 'Regalos', href: '/regalos' },
  { texto: 'Nosotros', href: '/nosotros' },
];
header.ligas = ligas;

const productos = ['Café de Chiapas 500 g', 'Café de Veracruz 250 g', 'Café descafeinado', 'Prensa francesa 1 L', 'Molino manual'];
header.addEventListener('buscar-texto', (e) => {
  const texto = (e as CustomEvent<{ texto: string }>).detail.texto.toLowerCase();
  header.sugerencias = productos.filter((p) => p.toLowerCase().includes(texto)).map((p, i) => ({ id: String(i), texto: p, precio: 189 + i * 40 }));
});

document.querySelector('#sesion')!.addEventListener('click', () => (header.usuario = header.usuario ? '' : 'Alejandro Torres'));
document.querySelector('#agregar')!.addEventListener('click', () => header.piezas++);

const registro = document.querySelector('#registro')!;
for (const t of ['navegar', 'abrir-carrito', 'abrir-cuenta', 'abrir-notificaciones', 'buscar', 'elegir-sugerencia']) {
  header.addEventListener(t, (e) => {
    registro.textContent = `${t} ${JSON.stringify((e as CustomEvent).detail ?? {})}\n` + (registro.textContent === 'Eventos…' ? '' : registro.textContent);
  });
}
