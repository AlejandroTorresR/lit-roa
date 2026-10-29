# @lit-roa/banner

Banner principal (hero) con imagen de fondo, versión para celular, antetítulo,
título, texto y botón. Funciona solo o como diapositiva de `<lr-carrusel>`.

```bash
npm install @lit-roa/banner
```

```html
<lr-banner
  prioritario
  imagen="/img/hero.jpg"
  imagen-celular="/img/hero-celular.jpg"
  antetitulo="Nueva cosecha"
  titulo="Café de altura de Chiapas"
  texto="Tostado cada semana y enviado a todo México."
  boton="Comprar ahora"
  href="/productos/cafe"
></lr-banner>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `imagen` / `imagen-celular` | `string` (la de celular se usa hasta 640 px) | `''` |
| `imagen-alt` | `string` (vacío = decorativa) | `''` |
| `antetitulo` · `titulo` · `texto` | `string` | `''` |
| `boton` · `href` | `string` | `''` |
| `id-banner` | `string` (viaja en el evento) | `''` |
| `alineacion` | `izquierda` · `centro` · `derecha` | `izquierda` |
| `prioritario` | `boolean` (carga la imagen de inmediato; úsalo en el primero) | `false` |

Evento: `clic-banner` con `{ id, href }`. El botón no navega solo; el sitio
decide (ctrl/cmd + clic sí abre la liga en otra pestaña).

```ts
document.addEventListener('clic-banner', (e) => router.navigateByUrl(e.detail.href));
```

Estilos: `--lr-banner-alto`, `--lr-banner-alto-celular`, `--lr-banner-radio`,
`--lr-banner-fondo`, `--lr-banner-velo`, `--lr-banner-ancho-texto`,
`--lr-banner-relleno-abajo`, `::part(contenido)`, `::part(boton)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/banner
```
