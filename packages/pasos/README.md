# @lit-roa/pasos

Pasos del checkout (stepper). Los pasos ya hechos llevan palomita y se
pueden tocar para regresar. Si el componente mide menos de 520 px, muestra
"Envío · Paso 3 de 4" con barra de avance y una liga al paso anterior.

```bash
npm install @lit-roa/pasos
```

```html
<lr-pasos actual="1" pasos='["Carrito","Datos","Envío","Pago"]'></lr-pasos>
<script>
  const pasos = document.querySelector('lr-pasos');
  pasos.addEventListener('cambio-paso', (e) => (pasos.actual = e.detail.indice));
</script>
```

El componente no cambia `actual` por su cuenta: avisa con `cambio-paso` y
tu sitio decide (por ejemplo, si los datos del paso actual son válidos).

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `pasos` | `(string \| { titulo, descripcion? })[]` (JSON en atributo) | `[]` |
| `actual` | `number` (desde 0) | `0` |
| `sin-regresar` | `boolean` | `false` |

Evento `cambio-paso` con `{ indice, paso }`.

## Desarrollo

```bash
npm run dev -w @lit-roa/pasos
```
