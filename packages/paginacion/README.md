# @lit-roa/paginacion

Paginación numerada (1 … 4 5 6 … 20) o botón "Cargar más" con
"Mostrando 24 de 120". En celular oculta los números lejanos.

```bash
npm install @lit-roa/paginacion
```

```html
<lr-paginacion pagina="5" total-paginas="20" href="/productos?pagina={n}"></lr-paginacion>
<lr-paginacion modo="cargar-mas" mostrando="24" total="120"></lr-paginacion>
```

Con `href` los números son ligas reales (bueno para SEO), pero el clic se
intercepta y lanza `cambio-pagina`; tu sitio navega.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `modo` | `paginas` · `cargar-mas` | `paginas` |
| `pagina` | `number` (desde 1) | `1` |
| `total-paginas` | `number` | `1` |
| `href` | `string` con `{n}` | — |
| `mostrando` / `total` | `number` (modo `cargar-mas`) | `0` |
| `cargando` | `boolean` (modo `cargar-mas`) | `false` |
| `texto-cargar-mas` | `string` | `'Cargar más productos'` |

Eventos: `cambio-pagina` con `{ pagina }`, y `cargar-mas`.

## Desarrollo

```bash
npm run dev -w @lit-roa/paginacion
```
