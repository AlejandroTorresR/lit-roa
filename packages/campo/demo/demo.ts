import '@lit-roa/boton';
import '@lit-roa/campo';

const formulario = document.querySelector<HTMLFormElement>('#formulario')!;
const registro = document.querySelector('#registro')!;
formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  const valido = [...formulario.querySelectorAll('lr-campo')].map((c) => c.reportValidity()).every(Boolean);
  registro.textContent = valido
    ? `submit → ${JSON.stringify(Object.fromEntries(new FormData(formulario)))}`
    : 'Hay campos por corregir';
});

// El error del teléfono viene "del servidor"; se quita en cuanto la persona corrige.
const telefono = formulario.querySelector<HTMLElement & { error: string; value: string }>('lr-campo[name="telefono"]')!;
telefono.addEventListener('input', () => {
  telefono.error = telefono.value.replace(/\D/g, '').length === 10 ? '' : 'El teléfono debe tener 10 dígitos.';
});
