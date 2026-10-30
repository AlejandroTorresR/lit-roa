const registro = document.querySelector('#registro')!;
const anotar = (nombre: string) => (e: Event) => (registro.textContent = `${nombre} → ${JSON.stringify((e as CustomEvent).detail ?? (e.target as { value?: string }).value ?? '')}`);
import '@lit-roa/spinner';
