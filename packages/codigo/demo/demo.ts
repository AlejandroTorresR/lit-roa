const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/codigo';

const codigo = document.querySelector('#codigo')!;
codigo.addEventListener('completo', anotar('completo'));

document.querySelector('#formulario')!.addEventListener('submit', (e) => {
  e.preventDefault();
  registro.textContent = `submit → ${JSON.stringify(Object.fromEntries(new FormData(e.target as HTMLFormElement)))}`;
});
