import '@lit-roa/banner';
const registro = document.querySelector("#registro")!;
const anotar = (e: Event) => {
  registro.textContent = `${e.type} ${JSON.stringify((e as CustomEvent).detail ?? {})}\n` + (registro.textContent === "Eventos…" ? "" : registro.textContent);
};
for (const t of ["clic-banner"]) document.addEventListener(t, anotar);
