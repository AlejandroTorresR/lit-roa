# @lit-roa/calificacion

Calificación con estrellas. De solo lectura acepta medios (4.5); con
`editable` el comprador elige con clic, dedo o flechas del teclado.

```bash
npm install @lit-roa/calificacion
```

```html
<lr-calificacion valor="4.5" conteo="128" mostrar-valor></lr-calificacion>
<lr-calificacion editable etiqueta="Tu calificación"></lr-calificacion>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `valor` | `number` | `0` |
| `maximo` | `number` | `5` |
| `editable` | `boolean` | `false` |
| `conteo` | `number` (muestra "(128)") | — |
| `mostrar-valor` | `boolean` (muestra "4.5") | `false` |
| `tamano` | `chico` · `mediano` · `grande` | `mediano` |
| `etiqueta` | `string` (texto accesible en modo editable) | `'Calificación'` |

## Eventos

| Evento | `detail` |
| --- | --- |
| `cambio` | `{ valor: number }` |

Estilos: `--lr-calificacion-color` y `--lr-calificacion-vacia`.

## Desarrollo

```bash
npm run dev -w @lit-roa/calificacion
```
