# @lit-roa/filtros

Dos componentes para el catálogo:

- `<lr-filtros>`: panel con grupos plegables de casillas, chips o rango
  (mín–máx, por ejemplo de precio), con etiquetas de los filtros activos y
  "Limpiar todo".
- `<lr-orden>`: selector "Ordenar por".

No filtran: avisan y el sitio pide a la API los productos. En celular, mete
`<lr-filtros>` en un `<lr-modal>` con un botón "Filtros".

```bash
npm install @lit-roa/filtros
```

```js
const f = document.querySelector('lr-filtros');
f.grupos = [
  { id: 'categoria', titulo: 'Categoría', opciones: [{ valor: 'cafe', etiqueta: 'Café', conteo: 24 }] },
  { id: 'tueste', titulo: 'Tueste', tipo: 'chips', opciones: [{ valor: 'Claro' }, { valor: 'Oscuro' }] },
  { id: 'precio', titulo: 'Precio', tipo: 'rango', precio: true },
];
f.addEventListener('cambio-filtros', (e) => cargarProductos(e.detail.valores));
// e.detail.valores = { categoria: ['cafe'], precio: [100, 500] }

document.querySelector('lr-orden').addEventListener('cambio-orden', (e) => ordenar(e.detail.orden));
```

## `<lr-filtros>`

| Atributo | Tipo |
| --- | --- |
| `grupos` | `{ id, titulo, tipo?: 'casillas' \| 'chips' \| 'rango', opciones?, min?, max?, precio?, cerrado? }[]` |
| `valores` | `Record<id, string[] \| [min \| null, max \| null]>` |
| `moneda` | `string` (`'MXN'`) |
| `sin-activos` | `boolean` |

Método `limpiar()`. Evento `cambio-filtros` con `{ valores }`.

## `<lr-orden>`

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `opciones` | `{ valor, etiqueta }[]` | relevancia, precio ↑, precio ↓, recientes |
| `orden` | `string` | `'relevancia'` |
| `etiqueta` | `string` | `'Ordenar por'` |

Evento `cambio-orden` con `{ orden }`.

## Desarrollo

```bash
npm run dev -w @lit-roa/filtros
```
