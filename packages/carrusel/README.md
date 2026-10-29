# @lit-roa/carrusel

Carrusel accesible: avanza solo, se pausa con el mouse encima, al enfocar algo
adentro o si la persona prefiere menos movimiento. Tiene botón de pausa,
flechas, puntos y se desliza con el dedo. Con `por-vista` muestra varias
diapositivas a la vez (por ejemplo, tarjetas de producto).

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
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `intervalo` | `number` (ms; `0` = no avanza solo) | `6000` |
| `por-vista` · `por-vista-celular` | `number` (celular = hasta 640 px) | `1` · `1` |
| `puntos-encima` | `boolean` (puntos sobre la imagen) | `false` |
| `ciclico` | `boolean` (después de la última vuelve a la primera) | `true` |
| `etiqueta` | `string` (nombre para lectores de pantalla) | `'Promociones'` |

Método: `ir(indice)`. Evento: `cambio-diapositiva` con `{ indice }`.

Estilos: `--lr-carrusel-espacio`, `--lr-carrusel-radio`, `--lr-carrusel-punto`,
`--lr-carrusel-punto-activo`.

## Desarrollo

```bash
npm run dev -w @lit-roa/carrusel
```
