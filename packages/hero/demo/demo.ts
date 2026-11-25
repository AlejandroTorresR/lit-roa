import '@lit-roa/hero';
import type { AnuncioHero, BotonHero } from '@lit-roa/hero';

const botones: BotonHero[] = [
  { texto: 'Ver productos', href: '/productos' },
  { texto: 'Próximos eventos', href: '/eventos' },
];

const anuncios: AnuncioHero[] = [
  {
    id: 'torneo',
    etiqueta: 'sáb 30 nov · 4 pm',
    titulo: 'Torneo regional de temporada',
    texto: 'Inscripción abierta. Premios para el top 8 y sobres para todos los participantes.',
    imagen: 'https://picsum.photos/id/1060/1200/800',
    boton: 'Inscribirme',
    href: '/eventos/torneo-regional',
  },
  {
    id: 'coleccion',
    antetitulo: 'Anuncio',
    titulo: 'Llegó la nueva colección',
    texto: 'Sobres, cajas y mazos de inicio ya disponibles. Aparta tu caja antes del viernes.',
    imagen: 'https://picsum.photos/id/180/1200/800',
    boton: 'Ver la colección',
    href: 'https://ejemplo.com/coleccion',
  },
  { id: 'fundas', antetitulo: 'Anuncio', titulo: '2×1 en fundas este fin de semana' },
];

for (const hero of document.querySelectorAll('lr-hero.ejemplo')) {
  Object.assign(hero, {
    portada: 'https://picsum.photos/id/431/1600/700',
    logo: 'https://picsum.photos/id/250/200/200',
    antetitulo: 'Bienvenido a',
    titulo: 'Arena TCG',
    texto: 'Cartas sueltas, sobres y torneos cada semana en el centro de Puebla.',
    botones,
    anuncios,
  });
}
Object.assign(document.querySelector('#sin-portada')!, { botones });

const registro = document.querySelector('#registro')!;
document.addEventListener('clic-hero', (e) => {
  registro.textContent = `clic-hero ${JSON.stringify((e as CustomEvent).detail)}\n` + (registro.textContent === 'Eventos…' ? '' : registro.textContent);
});
