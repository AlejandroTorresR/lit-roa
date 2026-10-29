# @lit-roa/migas

Migas de pan (Inicio › Café › Café de Chiapas). La última es la página actual;
cuando hay poco espacio (menos de 480 px) las del medio se recortan con "…".

```bash
npm install @lit-roa/migas
```

```html
<lr-migas migas='[{"texto":"Inicio","href":"/"},{"texto":"Café","href":"/cafe"},{"texto":"Café de Chiapas"}]'></lr-migas>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `migas` | `{ texto, href?, id? }[]` (JSON) | `[]` |
| `etiqueta` | `string` | `'Ruta de navegación'` |

Evento: `clic-miga` con `{ miga, indice }`. Las ligas no navegan solas; el
sitio decide (ctrl/cmd + clic sí abre otra pestaña).

## Desarrollo

```bash
npm run dev -w @lit-roa/migas
```
