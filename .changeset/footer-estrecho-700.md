---
'@lit-roa/custom-footer': patch
---

El footer pasa a una columna con ventana de 700 px o menos, medido con media query (antes medía el componente sin la barra de desplazamiento y cambiaba en ~655 px aunque el límite decía 640). Entre 701 y 960 px la marca ocupa su propia fila para que las columnas quepan. Los correos y direcciones largas parten la línea y ya no generan scroll horizontal.
