# @lit-roa/tarjeta-pedido

Tarjeta de un pedido para "Mis pedidos": miniaturas, número, estado, fecha,
lo que se compró y el total. Usa [`@lit-roa/etiqueta`](../etiqueta/README.md)
para el estado. El sitio decide el texto y el color del estado.

```bash
npm install @lit-roa/tarjeta-pedido
```

```html
<lr-tarjeta-pedido
  numero="A-1042"
  fecha="2026-10-28T17:20:00Z"
  estado="Enviado"
  tono-estado="info"
  total="527"
  resumen="Café de Chiapas 250 g, Taza de barro y 1 más"
  href="/pedido?pedido=abc123"
>
  <lr-boton tamano="chico">Pagar ahora</lr-boton>
</lr-tarjeta-pedido>
```

Con `href` toda la tarjeta se puede tocar (los botones del slot no). Antes de
abrir la liga lanza `ver-pedido`: si el sitio llama `preventDefault()` la
liga no se abre y el sitio navega con su router.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `numero` | `string` | `''` |
| `fecha` | `string` (ISO, se muestra como "28 oct 2026"; o texto) | `''` |
| `estado` | `string` | `''` |
| `tono-estado` | `neutral` · `primario` · `exito` · `aviso` · `peligro` · `info` | `neutral` |
| `total` | `number` (en pesos, no en centavos) | — |
| `moneda` | `string` | `'MXN'` |
| `resumen` | `string` | `''` |
| `imagenes` | `string[]` (hasta 3; JSON) | `[]` |
| `href` | `string` | `''` |

Evento `ver-pedido` con `{ numero, href }` (cancelable).

Slot por omisión: abajo de la tarjeta (botones o avisos).
Estilos: `--lr-tarjeta-pedido-fondo`, `::part(tarjeta)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/tarjeta-pedido
```
