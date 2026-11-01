---
'@lit-roa/custom-footer': patch
---

El logo de Mercado Pago ahora va incrustado en el JS compilado (data URI). Antes se pedía como archivo suelto (`mercado-pago.svg`) que no se incluía en `dist/` ni lo copiaban los sitios, así que en init-template salía la imagen rota.
