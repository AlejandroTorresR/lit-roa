---
"@lit-roa/avisos": patch
"@lit-roa/banner": patch
"@lit-roa/barra-anuncio": patch
"@lit-roa/boton": patch
"@lit-roa/buscador": patch
"@lit-roa/calificacion": patch
"@lit-roa/campo": patch
"@lit-roa/cantidad": patch
"@lit-roa/carrusel": patch
"@lit-roa/casilla": patch
"@lit-roa/codigo": patch
"@lit-roa/custom-footer": patch
"@lit-roa/custom-header": patch
"@lit-roa/estado-vacio": patch
"@lit-roa/etiqueta": patch
"@lit-roa/fecha-horario": patch
"@lit-roa/filtros": patch
"@lit-roa/galeria": patch
"@lit-roa/grilla-productos": patch
"@lit-roa/linea-carrito": patch
"@lit-roa/migas": patch
"@lit-roa/mini-carrito": patch
"@lit-roa/modal": patch
"@lit-roa/opciones": patch
"@lit-roa/paginacion": patch
"@lit-roa/pasos": patch
"@lit-roa/pestanas": patch
"@lit-roa/precio": patch
"@lit-roa/resumen-pedido": patch
"@lit-roa/selector": patch
"@lit-roa/spinner": patch
"@lit-roa/tarjeta-pedido": patch
"@lit-roa/tarjeta-producto": patch
"@lit-roa/variantes": patch
---

Los sitios que importan un componente con `import '@lit-roa/<nombre>'` ya lo registran al compilar: antes el bundler descartaba el archivo del componente (solo `dist/index.js` estaba marcado con efectos) y `<lr-…>` quedaba sin definir.
