# @lit-roa/tarjeta-producto

Tarjeta de producto con imagen, nombre, precio (con precio anterior tachado
si hay descuento) y botón para agregar al carrito.

```bash
npm install @lit-roa/tarjeta-producto
```

```ts
import '@lit-roa/tarjeta-producto';
```

```html
<lr-tarjeta-producto
  id-producto="cafe-250"
  nombre="Café de Chiapas 250 g"
  precio="189"
  precio-antes="220"
  imagen="https://…/cafe.jpg"
  href="/productos/cafe-250"
></lr-tarjeta-producto>
```

## Atributos

| Atributo | Propiedad | Tipo | Por omisión |
| --- | --- | --- | --- |
| `id-producto` | `idProducto` | `string` | `''` |
| `nombre` | `nombre` | `string` | `''` |
| `precio` | `precio` | `number` | `0` |
| `precio-antes` | `precioAntes` | `number` | — |
| `moneda` | `moneda` | `string` | `'MXN'` |
| `imagen` | `imagen` | `string` | `''` |
| `href` | `href` | `string` | `''` |
| `agotado` | `agotado` | `boolean` | `false` |
| `texto-boton` | `textoBoton` | `string` | `'Agregar al carrito'` |

## Eventos

| Evento | `detail` |
| --- | --- |
| `agregar-al-carrito` | `{ id: string, cantidad: number }` |

## Slots

| Slot | Uso |
| --- | --- |
| `etiqueta` | Contenido sobre la imagen ("Nuevo", "Oferta") |

## Desarrollo

```bash
npm run dev -w @lit-roa/tarjeta-producto
```
