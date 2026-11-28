# @lit-roa/hero

Carrusel principal de la página de inicio. Siempre empieza con una diapositiva de bienvenida
(antetítulo, título, texto, logo y hasta dos botones) y le siguen los anuncios de la tienda. La
portada de la tienda queda de fondo fijo de todo el carrusel; sin portada, un degradado del color
principal. Usa `lr-carrusel` por dentro (avance automático, pausa, arrastre, menos movimiento).

```bash
npm install @lit-roa/hero
```

```ts
import '@lit-roa/hero';
```

```html
<lr-hero
  disposicion="portada"
  portada="/portada.jpg"
  logo="/logo.png"
  antetitulo="Bienvenido a"
  titulo="Arena TCG"
  texto="Cartas sueltas, sobres y torneos cada semana."
></lr-hero>
<script>
  const hero = document.querySelector('lr-hero');
  hero.botones = [
    { texto: 'Ver productos', href: '/productos' },
    { texto: 'Próximos eventos', href: '/eventos' },
  ];
  hero.anuncios = [
    { id: 'torneo', etiqueta: 'sáb 30 nov · 4 pm', titulo: 'Torneo regional', imagen: '/torneo.jpg', boton: 'Inscribirme', href: '/eventos/torneo' },
  ];
  hero.addEventListener('clic-hero', (e) => console.log(e.detail)); // { id, href }
</script>
```

## Disposiciones

| `disposicion` | Bienvenida | Anuncios | Celular |
| --- | --- | --- | --- |
| `portada` (por omisión) | Portada a todo lo ancho con velo del lado del texto | Portada teñida del color principal, imagen en tarjeta a la derecha | Los anuncios no muestran imagen |
| `dividido` | Texto en tarjeta blanca, portada y logo al lado | Texto en tarjeta blanca, imagen al lado; portada desenfocada de marco | Imagen arriba de la tarjeta |
| `escaparate` | Centrada con logo | Imagen nítida en tarjeta; portada desenfocada; pestañas con barra de avance | Imagen chica arriba, barritas tipo historias |

### A todo lo ancho

Con `ancho-completo` (se combina con cualquier disposición) el hero va de orilla a orilla, sin
esquinas redondeadas y un poco más alto (34rem). El texto, la imagen de los anuncios y las pestañas
de `escaparate` quedan alineados con el ancho del sitio (`--lr-hero-ancho-contenido`, 1160px); las
flechas van en las orillas. El sitio debe ponerlo fuera de su contenedor centrado.

```html
<lr-hero ancho-completo disposicion="portada" …></lr-hero>
```

## Propiedades

| Propiedad | Atributo | Tipo | Por omisión |
| --- | --- | --- | --- |
| `disposicion` | `disposicion` | `'portada' \| 'dividido' \| 'escaparate'` | `'portada'` |
| `portada` / `portadaCelular` | `portada` / `portada-celular` | `string` | `''` |
| `logo` / `logoAlt` | `logo` / `logo-alt` | `string` | `''` |
| `antetitulo`, `titulo`, `texto` | igual | `string` | `''` |
| `botones` | — | `BotonHero[]` (`{ texto, href, variante? }`, máximo 2) | `[]` |
| `anuncios` | — | `AnuncioHero[]` (`{ id?, titulo, texto?, antetitulo?, etiqueta?, imagen?, imagenCelular?, imagenAlt?, boton?, href? }`) | `[]` |
| `intervalo` | `intervalo` | `number` (ms; `0` no avanza solo) | `7000` |
| `anchoCompleto` | `ancho-completo` | `boolean` | `false` |
| `ocultarImagenCelular` | `ocultar-imagen-celular` | `boolean` | `false` |
| `etiqueta` | `etiqueta` | `string` (nombre accesible) | `'Inicio'` |

## Evento

- `clic-hero`: al tocar un botón. `detail`: `{ id, href }` (`id` solo en anuncios). El sitio navega; con Ctrl o Cmd se abre como liga normal.

## Variables CSS

- `--lr-hero-ancho-contenido` (1160px): ancho del contenido con `ancho-completo`.
- `--lr-hero-alto` (30rem; 34rem con `ancho-completo`) y `--lr-hero-alto-celular` (32rem): alto mínimo.
- `--lr-hero-acento` (#facc15): etiqueta de los anuncios, antetítulo y barra de avance de las pestañas (esta con `--lr-carrusel-avance`).
- Toma el color principal y el redondeo de `--lr-color-primario` y `--lr-radio`.
