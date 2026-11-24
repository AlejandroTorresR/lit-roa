import '@lit-roa/menu-lateral';
import type { LigaMenu, LrMenuLateral } from '@lit-roa/menu-lateral';

const ligas: LigaMenu[] = [
  { texto: 'Comunidad', hijos: [{ texto: 'Tienda', href: '/products' }, { texto: 'Eventos', href: '/events' }, { texto: 'Tiendas', href: '/places' }] },
  {
    texto: 'Yu-Gi-Oh!',
    hijos: [{ texto: 'Todas las cartas', href: '/cards/yugioh' }, { texto: 'Mazos', href: '/decks' }, { texto: 'Calculadora', href: '/calc-online' }],
  },
  { texto: 'Admin', hijos: [{ grupo: 'Contenido' }, { texto: 'Todos los eventos', href: '/events/all' }, { grupo: 'Personas' }, { texto: 'Duelistas', href: '/duelists' }] },
  { texto: 'Contacto', href: '/contacto' },
];

const claro = document.querySelector<LrMenuLateral>('#menu-claro')!;
const oscuro = document.querySelector<LrMenuLateral>('#menu-oscuro')!;
for (const m of [claro, oscuro]) m.ligas = ligas;
document.querySelector('#claro')!.addEventListener('click', () => claro.abrir());
document.querySelector('#oscuro')!.addEventListener('click', () => oscuro.abrir());

const registro = document.querySelector('#registro')!;
for (const t of ['navegar', 'abrir', 'cerrar']) {
  document.addEventListener(t, (e) => {
    registro.textContent = `${t} ${JSON.stringify((e as CustomEvent).detail ?? {})}\n` + (registro.textContent === 'Eventos…' ? '' : registro.textContent);
  });
}
