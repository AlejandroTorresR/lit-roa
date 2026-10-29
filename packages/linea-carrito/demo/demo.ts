import '@lit-roa/linea-carrito';

const registro = document.querySelector('#registro')!;
for (const evento of ['cambio-cantidad', 'quitar', 'ver-producto']) {
  document.addEventListener(evento, (e) => {
    registro.textContent = `${evento} → ${JSON.stringify((e as CustomEvent).detail)}`;
    if (evento === 'quitar') (e.target as HTMLElement).remove();
  });
}
