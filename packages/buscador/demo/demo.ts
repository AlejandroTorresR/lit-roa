const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? '')}`);
import '@lit-roa/buscador';
import type { DetalleTexto, LrBuscador, Sugerencia } from '@lit-roa/buscador';

const catalogo: Sugerencia[] = [
  { id: 'cafe', texto: 'Café de Chiapas 250 g', subtitulo: 'Café', precio: 189 },
  { id: 'cafe-v', texto: 'Café de Veracruz 500 g', subtitulo: 'Café', precio: 320 },
  { id: 'cafetera', texto: 'Cafetera Chemex', subtitulo: 'Métodos', precio: 1290 },
  { id: 'taza', texto: 'Taza de barro', subtitulo: 'Tazas', precio: 149 },
  { id: 'taza-v', texto: 'Taza de viaje', subtitulo: 'Tazas', precio: 260 },
].map((s) => ({ ...s, imagen: `https://picsum.photos/seed/${s.id}/80` }));

const b = document.querySelector<LrBuscador>('#buscador')!;
b.addEventListener('buscar-texto', async (e) => {
  const { texto } = (e as CustomEvent<DetalleTexto>).detail;
  registro.textContent = `buscar-texto → ${texto}`;
  b.cargando = true;
  await new Promise((r) => setTimeout(r, 400)); // aquí iría la API
  b.sugerencias = catalogo.filter((s) => s.texto.toLowerCase().includes(texto.toLowerCase()));
  b.cargando = false;
});
b.addEventListener('buscar', anotar('buscar'));
b.addEventListener('elegir-sugerencia', anotar('elegir-sugerencia'));
