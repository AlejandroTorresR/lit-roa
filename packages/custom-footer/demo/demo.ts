import '@lit-roa/custom-footer';
import type { DetalleClicEnlace } from '@lit-roa/custom-footer';

const footer = document.querySelector('lr-custom-footer')!;

footer.grupos = [
  {
    titulo: 'Tienda',
    enlaces: [
      { texto: 'Productos', href: '/productos' },
      { texto: 'Servicios', href: '/servicios' },
      { texto: 'Eventos', href: '/eventos' },
      { texto: 'Ofertas', href: '/ofertas' },
    ],
  },
  {
    titulo: 'Ayuda',
    enlaces: [
      { texto: 'Preguntas frecuentes', href: '/ayuda' },
      { texto: 'Envíos y entregas', id: 'envios' },
      { texto: 'Devoluciones', id: 'devoluciones' },
      { texto: 'Contacto', href: '/contacto' },
    ],
  },
  {
    titulo: 'Legal',
    enlaces: [
      { texto: 'Aviso de privacidad', id: 'privacidad' },
      { texto: 'Términos y condiciones', id: 'terminos' },
    ],
  },
];

footer.redes = [
  { red: 'facebook', url: 'https://facebook.com/' },
  { red: 'instagram', url: 'https://instagram.com/' },
  { red: 'tiktok', url: 'https://tiktok.com/' },
  { red: 'whatsapp', url: 'https://wa.me/522221234567' },
  { red: 'youtube', url: 'https://youtube.com/' },
];

footer.contacto = {
  direccion: 'Av. Juárez 2915, Col. La Paz, Puebla, Pue.',
  telefono: '222 123 4567',
  correo: 'hola@cafelaroa.mx',
  horario: 'Lun a sáb 8:00–20:00',
};

footer.metodosPago = ['visa', 'mastercard', 'amex', 'mercado-pago'];

const registro = document.querySelector('#registro')!;
footer.addEventListener('clic-enlace', (evento) => {
  const { enlace, grupo } = (evento as CustomEvent<DetalleClicEnlace>).detail;
  // Aquí el sitio navegaría (enlace.href) o abriría una modal (enlace.id).
  registro.textContent = `clic-enlace → ${JSON.stringify({ grupo, ...enlace })}`;
});
