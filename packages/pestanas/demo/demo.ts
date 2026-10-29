import '@lit-roa/pestanas';
const registro = document.querySelector("#registro")!;
const anotar = (e: Event) => {
  registro.textContent = `${e.type} ${JSON.stringify((e as CustomEvent).detail ?? {})}\n` + (registro.textContent === "Eventos…" ? "" : registro.textContent);
};
for (const t of ["cambio-pestana"]) document.addEventListener(t, anotar);
