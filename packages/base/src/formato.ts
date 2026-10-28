/** Formatea una cantidad como precio, por omisión en pesos mexicanos. */
export function formatearPrecio(cantidad: number, moneda = 'MXN', idioma = 'es-MX'): string {
  return new Intl.NumberFormat(idioma, { style: 'currency', currency: moneda }).format(cantidad);
}
