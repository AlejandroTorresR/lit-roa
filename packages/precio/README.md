# @lit-roa/precio

Precio con precio anterior tachado, porcentaje de descuento calculado,
"Desde" para productos con varios precios y meses sin intereses.

```bash
npm install @lit-roa/precio
```

```html
<lr-precio precio="149" precio-antes="199"></lr-precio>
<lr-precio tamano="grande" precio="899" precio-antes="1050" meses="6"></lr-precio>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `precio` | `number` | `0` |
| `precio-antes` | `number` | — |
| `moneda` | `string` | `'MXN'` |
| `tamano` | `chico` · `mediano` · `grande` | `mediano` |
| `desde` | `boolean` | `false` |
| `sin-porcentaje` | `boolean` | `false` |
| `mostrar-moneda` | `boolean` | `false` |
| `meses` | `number` (meses sin intereses) | — |

Estilos: `--lr-precio-color`, `--lr-precio-color-oferta`,
`--lr-precio-descuento-fondo`, `--lr-precio-descuento-texto`, `::part(precio)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/precio
```
