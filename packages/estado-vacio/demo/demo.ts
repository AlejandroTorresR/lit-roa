const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/estado-vacio';

document.addEventListener('accion', (e) => {
  e.preventDefault(); // el sitio navega
  anotar('accion')(e);
});
