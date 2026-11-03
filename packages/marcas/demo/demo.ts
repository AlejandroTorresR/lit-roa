import '@lit-roa/marcas';
import type { LrMarcas, Marca } from '@lit-roa/marcas';

const colores = ['#0f766e', '#b45309', '#1d4ed8', '#be123c', '#6d28d9', '#15803d', '#0369a1'];
const nombres = ['Altura', 'Moka', 'Verde Sur', 'Tostado', 'La Finca', 'Brisa', 'Cumbre'];
const logo = (nombre: string, color: string, ancho: number) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="60" viewBox="0 0 ${ancho} 60"><circle cx="30" cy="30" r="22" fill="${color}"/><text x="62" y="40" font-family="sans-serif" font-weight="700" font-size="26" fill="${color}">${nombre}</text></svg>`
  );
const marcas: Marca[] = nombres.map((n, i) => ({ src: logo(n, colores[i], 70 + n.length * 17), alt: n, href: i % 2 ? `/marcas/${i}` : undefined }));

for (const el of document.querySelectorAll<LrMarcas>('lr-marcas[data-demo]')) el.marcas = marcas;
document.querySelector<LrMarcas>('#pocas')!.marcas = marcas.slice(0, 2);
