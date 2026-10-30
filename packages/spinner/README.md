# @lit-roa/spinner

Indicador de carga que gira, accesible para lectores de pantalla.

```bash
npm install @lit-roa/spinner
```

```html
<lr-spinner></lr-spinner>
<lr-spinner tamano="chico" texto="Buscando sucursales…"></lr-spinner>
<lr-spinner centrado tamano="grande" texto="Revisando tu pago…"></lr-spinner>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `tamano` | `chico` · `mediano` · `grande` | `mediano` |
| `texto` | `string` (visible junto al indicador) | `''` |
| `etiqueta` | `string` (para lectores de pantalla si no hay `texto`) | `'Cargando'` |
| `centrado` | `boolean` (todo el ancho, con espacio arriba y abajo) | `false` |

Estilos: `--lr-spinner-color` (por omisión `--lr-color-primario`), `::part(spinner)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/spinner
```
