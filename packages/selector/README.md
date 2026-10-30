# @lit-roa/selector

Lista desplegable (`<select>` nativo) con etiqueta, ayuda y mensaje de
error, con el mismo aspecto que [`lr-campo`](../campo/README.md). Participa
en el `<form>` que la contiene como un `<select>` normal.

```bash
npm install @lit-roa/selector
```

```html
<lr-selector etiqueta="Sucursal" name="sucursal" placeholder="Elige una sucursal" requerido></lr-selector>
<script type="module">
  const s = document.querySelector('lr-selector');
  s.opciones = [
    { valor: 'centro', etiqueta: 'Centro' },
    { valor: 'cholula', etiqueta: 'Cholula (cerrada hoy)', deshabilitada: true },
  ];
  s.addEventListener('change', () => console.log(s.value));
</script>
```

En Angular: `<lr-selector [opciones]="opciones" [value]="id()" (change)="id.set($any($event.target).value)">`.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `etiqueta` | `string` | `''` |
| `name` / `value` | `string` | `''` |
| `opciones` | `{ valor, etiqueta?, deshabilitada?, grupo? }[]` (JSON) | `[]` |
| `placeholder` | `string` (primera opción vacía; sin texto no aparece) | `''` |
| `ayuda` / `error` | `string` | `''` |
| `requerido` / `deshabilitado` | `boolean` | `false` |
| `autocomplete` | `string` | `''` |

Las opciones con el mismo `grupo` se juntan bajo ese título (`<optgroup>`).

Eventos nativos `input` y `change`. Métodos `checkValidity()` y `reportValidity()`.

Estilos: `--lr-campo-borde`, `--lr-campo-fondo`, `--lr-color-peligro`,
`::part(etiqueta)`, `::part(selector)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/selector
```
