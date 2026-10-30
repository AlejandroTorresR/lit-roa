# @lit-roa/codigo

Campo para un código de un solo uso, como el de 6 dígitos que llega por
correo para entrar a la cuenta del comprador. Se ve como una caja por
dígito, pero por dentro es un solo `<input>`: pegar el código (aunque traiga
espacios o guiones), el autollenado del celular y borrar funcionan como en
cualquier campo.

```bash
npm install @lit-roa/codigo
```

```html
<form>
  <lr-codigo etiqueta="Código de 6 dígitos" name="codigo" requerido></lr-codigo>
  <lr-boton tipo="submit">Entrar</lr-boton>
</form>
<script type="module">
  const c = document.querySelector('lr-codigo');
  // Opcional: entrar en cuanto está completo, sin tocar el botón.
  c.addEventListener('completo', (e) => verificar(e.detail.valor));
</script>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `etiqueta` | `string` | `''` |
| `name` / `value` | `string` | `''` |
| `digitos` | `number` | `6` |
| `alfanumerico` | `boolean` (acepta letras; las pasa a mayúsculas) | `false` |
| `ayuda` / `error` | `string` | `''` |
| `requerido` / `deshabilitado` | `boolean` | `false` |

Eventos: `input` (nativo) y `completo` con `{ valor }` cuando ya están
todos los dígitos. Método `limpiar()`.

Estilos: `--lr-codigo-ancho` (3rem), `--lr-codigo-espacio`,
`--lr-campo-borde`, `--lr-campo-fondo`, `::part(etiqueta)`, `::part(caja)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/codigo
```
