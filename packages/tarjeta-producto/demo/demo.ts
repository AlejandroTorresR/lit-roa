import '@lit-roa/tarjeta-producto';

const registro = document.querySelector('#registro')!;
document.addEventListener('agregar-al-carrito', (evento) => {
  const { detail } = evento as CustomEvent;
  registro.textContent += `\nagregar-al-carrito ${JSON.stringify(detail)}`;
});
