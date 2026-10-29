# @lit-roa/mini-carrito

Botón de carrito con contador (salta cuando sube) y panel lateral con lo
que pongas adentro: normalmente `<lr-linea-carrito compacta>` y, en el
pie, el subtotal y el botón de pagar. En celular el panel ocupa toda la
pantalla. Se cierra con la X, Esc o tocando el fondo.

```bash
npm install @lit-roa/mini-carrito @lit-roa/linea-carrito
```

```html
<lr-mini-carrito cantidad="3">
  <lr-linea-carrito compacta id-producto="cafe" nombre="Café" precio="189" cantidad="2"></lr-linea-carrito>
  <div slot="pie">
    <p>Subtotal: $378.00</p>
    <lr-boton bloque>Ir a pagar</lr-boton>
  </div>
</lr-mini-carrito>
```

Si prefieres llevar a una página de carrito en lugar del panel, usa
`sin-panel` y escucha `abrir`.

## Propiedades y métodos

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `cantidad` | `number` (piezas; 0 muestra el mensaje de vacío) | `0` |
| `abierto` | `boolean` | `false` |
| `titulo` | `string` | `'Tu carrito'` |
| `icono` | `bolsa` · `carrito` | `bolsa` |
| `sin-panel` | `boolean` | `false` |
| `texto-vacio` | `string` | `'Tu carrito está vacío.'` |

`abrir()` y `cerrar()`.

## Eventos

| Evento | Uso |
| --- | --- |
| `abrir` | Al tocar el botón. Cancelable: `preventDefault()` no abre el panel. |
| `cerrar` | Al cerrar el panel. |

Los eventos de las líneas (`cambio-cantidad`, `quitar`…) también suben
hasta aquí.

## Slots

| Slot | Uso |
| --- | --- |
| (por omisión) | Contenido del panel |
| `pie` | Parte fija de abajo |
| `vacio` | Reemplaza el mensaje de carrito vacío |
| `icono` | Reemplaza el ícono del botón |

Estilos: `--lr-mini-carrito-ancho`, `--lr-mini-carrito-contador`,
`--lr-mini-carrito-pie`, `--lr-mini-carrito-hover`, y `::part(boton)`,
`::part(contador)`, `::part(panel)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/mini-carrito
```
