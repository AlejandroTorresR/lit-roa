import '@lit-roa/barra-anuncio';
import { iconoTruck } from '@lit-roa/base';
import { render } from 'lit';
render(iconoTruck, document.querySelector('#icono')!);
document.querySelector('#reiniciar')!.addEventListener('click', () => {
  try { localStorage.removeItem('lr-barra-anuncio:demo'); } catch { /* */ }
  document.querySelector('#recordada')!.toggleAttribute('oculta', false);
});
const registro = document.querySelector("#registro")!;
const anotar = (e: Event) => {
  registro.textContent = `${e.type} ${JSON.stringify((e as CustomEvent).detail ?? {})}\n` + (registro.textContent === "Eventos…" ? "" : registro.textContent);
};
for (const t of ["clic-anuncio", "cerrar"]) document.addEventListener(t, anotar);
