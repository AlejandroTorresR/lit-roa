# @lit-roa/boton

Botón con variantes, tamaños, estado de carga y modo liga. Con
`tipo="submit"` envía el formulario que lo contiene, y Enter en un campo
del formulario también lo envía (como un botón nativo).

```bash
npm install @lit-roa/boton
```

```html
<lr-boton>Agregar al carrito</lr-boton>
<lr-boton variante="contorno" href="/productos">Ver productos</lr-boton>
<lr-boton cargando>Pagando…</lr-boton>
<form><lr-boton tipo="submit" bloque>Pagar</lr-boton></form>
```

Escucha el `click` normal. Si está `deshabilitado` o `cargando`, el clic no llega.

`enlace` se ve como liga subrayada dentro del texto (sin caja ni alto mínimo).
`contorno-peligro` es el de borrar sin fondo rojo.

Enter envía el formulario solo con el primer `lr-boton tipo="submit"` y si el
formulario no tiene un botón de envío nativo.

## Propiedades

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `variante` | `primario` · `secundario` · `contorno` · `texto` · `enlace` · `peligro` · `contorno-peligro` | `primario` |
| `tamano` | `chico` · `mediano` · `grande` | `mediano` |
| `tipo` | `button` · `submit` · `reset` | `button` |
| `href` / `target` | `string` (lo convierte en liga) | — |
| `deshabilitado` / `disabled` | `boolean` (los dos valen; `disabled` sirve para `[disabled]` de Angular). Un `<fieldset disabled>` también lo deshabilita | `false` |
| `cargando` | `boolean` (muestra un indicador y bloquea el clic) | `false` |
| `bloque` | `boolean` (todo el ancho) | `false` |
| `etiqueta` | `string` (texto accesible si solo lleva ícono) | — |

## Slots

| Slot | Uso |
| --- | --- |
| (por omisión) | Texto |
| `inicio` / `fin` | Ícono antes o después del texto |

## Estilos

Usa `--lr-color-primario`, `--lr-color-sobre-primario` y `--lr-radio`.
Además: `--lr-boton-secundario-fondo`, `--lr-color-peligro`, y `::part(boton)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/boton
```
