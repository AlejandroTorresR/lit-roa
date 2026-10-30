const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/casilla';

document.querySelector('#promos')!.addEventListener('change', (e) =>
  (registro.textContent = `change → marcada: ${(e.target as HTMLElement & { marcada: boolean }).marcada}`),
);

document.querySelector('#formulario')!.addEventListener('submit', (e) => {
  e.preventDefault();
  registro.textContent = `submit → ${JSON.stringify(Object.fromEntries(new FormData(e.target as HTMLFormElement)))}`;
});
