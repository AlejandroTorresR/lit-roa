# @lit-roa/estado-vacio

Mensaje para cuando no hay nada que mostrar: "Tu carrito está vacío",
"Todavía no tienes pedidos", "Sin resultados". Lleva ícono, título, texto
y un botón opcional.

```bash
npm install @lit-roa/estado-vacio
```

```html
<lr-estado-vacio
  icono="carrito"
  titulo="Tu carrito está vacío"
  texto="Agrega productos y aquí los verás."
  accion="Ver productos"
  href="/"
></lr-estado-vacio>
```

Con `href` el botón es una liga normal, pero antes lanza `accion`: si el
sitio llama `preventDefault()` la liga no se abre y el sitio navega con su
router. Sin `href` es un botón y solo lanza el evento.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `icono` | `bolsa` · `carrito` · `pedidos` · `paquete` · `busqueda` · `calendario` · `error` · `ninguno` | `bolsa` |
| `titulo` / `texto` | `string` | `''` |
| `accion` | `string` (texto del botón; sin texto no hay botón) | `''` |
| `href` | `string` | `''` |
| `compacto` | `boolean` (menos espacio, para paneles chicos) | `false` |

Evento `accion` con `{ href }` (cancelable).

Slots: por omisión (debajo del texto, por ejemplo más botones) e `icono`.
Estilos: `--lr-estado-vacio-fondo`, `--lr-estado-vacio-icono`,
`::part(contenedor)`, `::part(titulo)`, `::part(accion)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/estado-vacio
```
