const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/tarjeta-pedido';

const lista = document.querySelector('#lista')!;
lista.addEventListener('ver-pedido', (e) => {
  e.preventDefault(); // el sitio navega
  anotar('ver-pedido')(e);
});
document.querySelector('#pagar')!.addEventListener('click', () => (registro.textContent = 'clic en Pagar ahora'));
lista.querySelectorAll('lr-tarjeta-pedido')[0]!.setAttribute('imagenes', JSON.stringify([
  'https://picsum.photos/seed/cafe/120',
  'https://picsum.photos/seed/taza/120',
]));
