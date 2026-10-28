/**
 * Lanza un evento propio que atraviesa el shadow DOM, para que el sitio
 * (Angular, WordPress, etc.) lo escuche con `addEventListener` o
 * `(nombre-evento)="..."` en Angular.
 */
export function emitir<T>(origen: HTMLElement, nombre: string, detalle?: T): boolean {
  return origen.dispatchEvent(
    new CustomEvent<T>(nombre, { detail: detalle, bubbles: true, composed: true, cancelable: true }),
  );
}
