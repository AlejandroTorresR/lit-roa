# @lit-roa/variantes

Selector de variantes (talla, color, molienda…). Cada opción es un grupo
de radio botones accesible con teclado. Tipo `botones` o `colores`
(círculos con color o imagen). Los agotados se ven tachados y no se pueden
elegir.

```bash
npm install @lit-roa/variantes
```

```js
const v = document.querySelector('lr-variantes');
v.opciones = [
  { nombre: 'Color', tipo: 'colores', valores: [
    { valor: 'negro', etiqueta: 'Negro', color: '#1f2937' },
    { valor: 'verde', etiqueta: 'Verde', color: '#4d7c0f', disponible: false },
  ] },
  { nombre: 'Talla', valores: [{ valor: 'S' }, { valor: 'M' }, { valor: 'L' }] },
];
v.seleccion = { Color: 'negro' };
v.addEventListener('cambio-variante', (e) => {
  // e.detail = { opcion, valor, seleccion, completa }
  // Busca la variante en tu catálogo, actualiza precio, existencias y
  // la disponibilidad de las otras opciones (v.opciones = …).
});
```

| Atributo | Tipo |
| --- | --- |
| `opciones` | `{ nombre, tipo?: 'botones' \| 'colores', valores: { valor, etiqueta?, color?, imagen?, disponible? }[] }[]` |
| `seleccion` | `Record<string, string>` (nombre de opción → valor) |

Evento `cambio-variante` con `{ opcion, valor, seleccion, completa }`;
`completa` es `true` cuando ya hay valor en todas las opciones (para
habilitar "Agregar al carrito").

## Desarrollo

```bash
npm run dev -w @lit-roa/variantes
```
