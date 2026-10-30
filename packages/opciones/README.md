# @lit-roa/opciones

Grupo de opciones de las que se elige una (radio botones), como tarjetas
con descripción y un detalle a la derecha, o como lista sencilla. Sirve para
"Envío a domicilio / Recoger en sucursal", la sucursal o la forma de pago.
Se maneja con flechas y participa en el `<form>` que lo contiene.

```bash
npm install @lit-roa/opciones
```

```html
<lr-opciones etiqueta="¿Cómo quieres recibirlo?" name="entrega" value="envio"></lr-opciones>
<script type="module">
  const o = document.querySelector('lr-opciones');
  o.opciones = [
    { valor: 'envio', etiqueta: 'Envío a domicilio', descripcion: 'Llega en 2 a 4 días', detalle: '$99.00' },
    { valor: 'recoger', etiqueta: 'Recoger en sucursal', detalle: 'Gratis' },
  ];
  o.addEventListener('change', () => console.log(o.value));
</script>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `etiqueta` | `string` (título del grupo) | `''` |
| `name` / `value` | `string` | `''` |
| `opciones` | `{ valor, etiqueta?, descripcion?, detalle?, deshabilitada? }[]` (JSON) | `[]` |
| `variante` | `tarjetas` · `lista` | `tarjetas` |
| `columnas` | `number` (si el componente mide 480 px o más) | `1` |
| `error` | `string` | `''` |
| `requerido` / `deshabilitado` | `boolean` | `false` |

Evento nativo `change`; el valor elegido está en `value`.

Estilos: `--lr-opciones-borde`, `::part(etiqueta)`, `::part(opcion)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/opciones
```
