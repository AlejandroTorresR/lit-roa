import '@lit-roa/boton';

const registro = document.querySelector('#registro')!;
document.querySelectorAll('lr-boton').forEach((b) =>
  b.addEventListener('click', () => (registro.textContent = `click → ${b.textContent?.trim()}`)),
);
document.querySelector('#formulario')!.addEventListener('submit', (e) => {
  e.preventDefault();
  registro.textContent = `submit → ${JSON.stringify(Object.fromEntries(new FormData(e.target as HTMLFormElement)))}`;
});
