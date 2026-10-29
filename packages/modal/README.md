# @lit-roa/modal

Ventana modal con `<dialog>` nativo: atrapa el foco, se cierra con Esc o
con un clic en el fondo y bloquea el scroll de la página. En celular sale
desde abajo (salvo `tamano="chico"`).

```bash
npm install @lit-roa/modal
```

```html
<lr-modal id="terminos" titulo="Términos y condiciones">
  <p>…</p>
  <lr-boton slot="pie">Aceptar</lr-boton>
</lr-modal>
<script>
  const modal = document.querySelector('#terminos');
  modal.abrir(); // o modal.abierto = true
  modal.addEventListener('cerrar', (e) => console.log(e.detail.motivo));
</script>
```

En Angular: `<lr-modal [abierto]="verTerminos" (cerrar)="verTerminos = false">`.

## Propiedades y métodos

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `abierto` | `boolean` | `false` |
| `titulo` | `string` | `''` |
| `tamano` | `chico` · `mediano` · `grande` · `completo` | `mediano` |
| `sin-boton-cerrar` | `boolean` | `false` |
| `sin-cerrar-fondo` | `boolean` (un clic en el fondo no la cierra) | `false` |
| `etiqueta-cerrar` | `string` | `'Cerrar'` |

`abrir()` y `cerrar()`.

## Eventos

| Evento | `detail` |
| --- | --- |
| `abrir` | — |
| `cerrar` | `{ motivo: 'boton' \| 'escape' \| 'fondo' \| 'programa' }`. Cancelable: `preventDefault()` la deja abierta (salvo `programa`). |

## Slots

| Slot | Uso |
| --- | --- |
| (por omisión) | Contenido |
| `titulo` | Reemplaza el texto de `titulo` |
| `pie` | Botones de acción; si está vacío no se muestra |

## Estilos

`--lr-modal-ancho`, `--lr-modal-fondo` (color del fondo oscuro) y
`::part(dialogo)`, `::part(cuerpo)`, `::part(pie)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/modal
```
