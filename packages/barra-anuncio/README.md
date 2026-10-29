# @lit-roa/barra-anuncio

Barra delgada de anuncios arriba del sitio ("Envío gratis desde $999"). Con
varios mensajes los rota; se puede cerrar y, con `recordar`, no vuelve a salir
en ese navegador hasta que cambie el texto.

```bash
npm install @lit-roa/barra-anuncio
```

```html
<lr-barra-anuncio
  cerrable
  recordar="principal"
  mensajes='[{"texto":"Envío gratis desde $999","liga":"Ver detalles","href":"/envios"},{"texto":"6 meses sin intereses"}]'
></lr-barra-anuncio>

<lr-barra-anuncio texto="Pedidos antes de las 2 pm salen el mismo día"></lr-barra-anuncio>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `mensajes` | `{ texto, liga?, href?, id? }[]` (JSON) | `[]` |
| `texto` | `string` (atajo para un solo mensaje) | `''` |
| `intervalo` | `number` (ms entre mensajes) | `5000` |
| `cerrable` | `boolean` | `false` |
| `recordar` | `string` (clave en `localStorage`) | `''` |
| `oculta` | `boolean` | `false` |

Eventos: `clic-anuncio` con `{ mensaje }` y `cerrar`. Slot `icono`.
Método: `cerrar()`.

Estilos: `--lr-anuncio-fondo`, `--lr-anuncio-texto`, `--lr-anuncio-ancho`.

## Desarrollo

```bash
npm run dev -w @lit-roa/barra-anuncio
```
