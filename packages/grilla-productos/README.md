# @lit-roa/grilla-productos

Grilla responsive para tarjetas de producto. Ajusta las columnas al ancho
disponible y, con `cargando`, muestra tarjetas esqueleto animadas.

```bash
npm install @lit-roa/grilla-productos
```

```html
<lr-grilla-productos cargando columnas="4">
  <lr-tarjeta-producto …></lr-tarjeta-producto>
  <p slot="vacio">No hay productos con esos filtros.</p>
</lr-grilla-productos>
```

En Angular: `<lr-grilla-productos [cargando]="cargando()">` con un `@for` de tarjetas adentro.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `cargando` | `boolean` | `false` |
| `esqueletos` | `number` | `8` |
| `columnas` | `number` (fijas en escritorio; bajan a 3 en tablet y 2 en celular) | automáticas |
| `esqueleto-con-boton` | `boolean` | `false` |
| `texto-vacio` / `texto-cargando` | `string` | — |

Slot por omisión: tarjetas. Slot `vacio`: cuando no hay tarjetas.

Estilos: `--lr-grilla-ancho-minimo` (220px), `--lr-grilla-espacio`,
`--lr-grilla-columnas-celular` (2), `::part(grilla)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/grilla-productos
```
