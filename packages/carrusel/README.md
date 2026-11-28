# @lit-roa/carrusel

Carrusel accesible hecho sobre [Embla Carousel](https://www.embla-carousel.com)
(~8 KB con gzip, incluido el efecto de desvanecer). Avanza solo, se pausa con el mouse encima, al enfocar algo
adentro o si la persona prefiere menos movimiento. Tiene botón de pausa,
flechas, puntos o miniaturas, y se arrastra con el dedo o con el mouse. El ciclo
es infinito de verdad: después de la última sigue la primera, sin regresar. Con
`por-vista` muestra varias diapositivas a la vez (por ejemplo, tarjetas de
producto); con decimales (`1.3`) se asoma la siguiente.

```bash
npm install @lit-roa/carrusel @lit-roa/banner
```

```html
<lr-carrusel puntos-encima>
  <lr-banner imagen="/img/1.jpg" titulo="Nueva cosecha" boton="Comprar" href="/cafe"></lr-banner>
  <lr-banner imagen="/img/2.jpg" titulo="Envío gratis desde $999"></lr-banner>
</lr-carrusel>

<lr-carrusel por-vista="4" por-vista-celular="2" intervalo="0" etiqueta="Más vendidos" style="--lr-carrusel-espacio: 1rem">
  <lr-tarjeta-producto …></lr-tarjeta-producto>
  …
</lr-carrusel>

<!-- Galería con fundido y miniaturas -->
<lr-carrusel efecto="desvanecer" miniaturas intervalo="0" etiqueta="Galería">
  <img src="/img/a.jpg" alt="…" />
  <img src="/img/b.jpg" alt="…" data-miniatura="/img/b-chica.jpg" />
</lr-carrusel>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `intervalo` | `number` (ms; `0` = no avanza solo) | `6000` |
| `por-vista` · `por-vista-celular` | `number` (celular = hasta 640 px) | `1` · `1` |
| `puntos-encima` | `boolean` (puntos sobre la imagen) | `false` |
| `ciclico` | ciclo infinito; para quitarlo: `ciclico="false"` | `true` |
| `efecto` | `'deslizar' \| 'desvanecer'` (fundido; una a la vez) | `'deslizar'` |
| `alinear` | `'inicio' \| 'centro'` (dónde queda la activa) | `'inicio'` |
| `por-pagina` | `boolean` (flechas y autoavance mueven una vista completa) | `false` |
| `miniaturas` | `boolean` (miniaturas en lugar de puntos; usa `data-miniatura`, `imagen` o el primer `<img>`) | `false` |
| `pestanas` | `boolean` (barra encima de la parte de abajo con el título de cada diapositiva, `data-pestana` y `data-pestana-detalle`, y barra de avance; en celular, barritas) | `false` |
| `sin-arrastre` | `boolean` (no se arrastra con dedo ni mouse) | `false` |
| `etiqueta` | `string` (nombre para lectores de pantalla) | `'Promociones'` |

Método: `ir(indice)`. Evento: `cambio-diapositiva` con `{ indice }`.

Estilos: `--lr-carrusel-espacio`, `--lr-carrusel-radio`, `--lr-carrusel-punto`,
`--lr-carrusel-punto-activo`, `--lr-carrusel-miniatura` (tamaño, `4.5rem`),
`--lr-carrusel-pestanas-fondo`, `--lr-carrusel-pestanas-relleno` (margen a los lados de la barra en escritorio, `0`) y `--lr-carrusel-avance` (barra de avance, `#facc15`).

Cuando la navegación va encima (`puntos-encima` o `pestanas`), cada diapositiva recibe
`--lr-carrusel-reserva-abajo` con el espacio que debe dejar libre abajo.

## Desarrollo

```bash
npm run dev -w @lit-roa/carrusel
```
