# @lit-roa/campo

Campo de formulario con etiqueta, ayuda, mensaje de error, contenido
antes/después (como "$") y botón para ver la contraseña. Funciona dentro de
un `<form>` igual que un `<input>`: entra en `FormData` y respeta
`requerido`, `pattern`, `minlength`, etc.

```bash
npm install @lit-roa/campo
```

```html
<form>
  <lr-campo etiqueta="Correo" tipo="email" name="correo" requerido></lr-campo>
  <lr-campo etiqueta="Monto" tipo="number" name="monto"><span slot="inicio">$</span></lr-campo>
  <lr-campo etiqueta="Notas" tipo="textarea" name="notas"></lr-campo>
</form>
```

Lanza los eventos nativos `input` y `change`; el valor está en `campo.value`.
Para un error que viene del servidor usa `error="El correo ya existe"`.
`reportValidity()` muestra el mensaje debajo del campo.

En Angular: `<lr-campo [value]="correo" (input)="correo = $any($event.target).value">`.

## Propiedades

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `etiqueta` | `string` | `''` |
| `tipo` | `text` · `email` · `tel` · `number` · `password` · `search` · `url` · `textarea` | `text` |
| `name` / `value` / `placeholder` | `string` | `''` |
| `ayuda` | `string` (texto debajo) | `''` |
| `error` | `string` (lo marca inválido) | `''` |
| `requerido` / `deshabilitado` / `solo-lectura` | `boolean` | `false` |
| `autocomplete` / `inputmode` / `pattern` | `string` | `''` |
| `minlength` / `maxlength` | `number` | — |
| `min` / `max` / `step` | `string` | `''` |
| `filas` | `number` (solo `textarea`) | `4` |
| `sin-validacion-visible` | `boolean` (no muestra el mensaje del navegador) | `false` |

## Slots

`inicio` y `fin`: contenido dentro del campo, a los lados.

## Estilos

`--lr-campo-borde`, `--lr-campo-fondo`, `--lr-color-peligro` y
`::part(etiqueta)`, `::part(caja)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/campo
```
