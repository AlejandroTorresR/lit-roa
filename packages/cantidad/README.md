# @lit-roa/cantidad

Selector de cantidad con botones − y +. También se puede escribir el
número o usar las flechas ↑ ↓. Respeta `min` y `max` (por ejemplo, las
existencias) y funciona dentro de un `<form>` con `name`.

```bash
npm install @lit-roa/cantidad
```

```html
<lr-cantidad valor="1" max="5"></lr-cantidad>
<script>
  document.querySelector('lr-cantidad').addEventListener('cambio', (e) => console.log(e.detail.valor));
</script>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `valor` | `number` | `1` |
| `min` | `number` | `1` |
| `max` | `number` | sin límite |
| `paso` | `number` | `1` |
| `name` | `string` | `''` |
| `deshabilitado` | `boolean` | `false` |
| `tamano` | `chico` · `mediano` | `mediano` |
| `etiqueta` | `string` (texto accesible) | `'Cantidad'` |

Evento `cambio` con `{ valor }`. Estilo: `--lr-cantidad-borde`.

## Desarrollo

```bash
npm run dev -w @lit-roa/cantidad
```
