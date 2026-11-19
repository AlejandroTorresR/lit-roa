# @lit-roa/pantalla-carga

Pantalla de carga de todo el sitio: el logo de la tienda late al centro y una barra corre
debajo. Se quita cuando el sitio avisa que ya cargó lo necesario, o sola al llegar al tope.

```bash
npm install @lit-roa/pantalla-carga
```

```ts
import '@lit-roa/pantalla-carga';
```

Ponla en el HTML de la página (no en una plantilla que dibuje el framework), con el logo como
hijo y estos estilos en el `<head>`. Así se ve desde el primer instante, antes de que cargue el
JavaScript, y no hay pantalla en blanco:

```html
<style>
  lr-pantalla-carga:not(:defined) { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; background: #fff; }
  lr-pantalla-carga:not(:defined) > img { width: 7.5rem; height: 7.5rem; object-fit: contain; }
</style>

<lr-pantalla-carga texto="Cargando la tienda…">
  <img src="assets/logo.png" alt="Nombre de la tienda" />
</lr-pantalla-carga>
```

Cuando terminen las peticiones de la página:

```ts
document.querySelector('lr-pantalla-carga')?.ocultar();
// o bien: pantalla.listo = true
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `listo` | `boolean` (al ponerse, se quita) | `false` |
| `texto` | `string` (aparece si tarda más de `aviso-ms`) | `'Cargando…'` |
| `aviso-ms` | `number` (ms desde que empezó a cargar la página) | `2500` |
| `tope-ms` | `number` (ms desde que empezó a cargar la página; `0` = sin tope) | `4000` |

Los tiempos cuentan desde que el navegador empezó a cargar la página (`performance.now()`), no
desde que se registró el componente.

Método: `ocultar()` (con animación de salida; llamarla otra vez no hace nada). Al terminar de
desaparecer queda con `hidden` y lanza `lr-pantalla-oculta` con `{ porTope }` (`true` si se quitó
por el tope).

Estilos:

- `--lr-pantalla-carga-fondo` (por omisión `--lr-color-fondo`, blanco)
- `--lr-pantalla-carga-acento`, color de la barra (por omisión `--lr-color-primario`)
- `--lr-pantalla-carga-logo` (7.5rem) y `--lr-pantalla-carga-logo-celular` (6.5rem, hasta 600 px)
- `--lr-pantalla-carga-z` (1000)
- `::part(centro)`, `::part(logo)`, `::part(barra)`, `::part(texto)`

Con movimiento reducido el logo queda fijo y la barra no corre.

## Desarrollo

```bash
npm run dev -w @lit-roa/pantalla-carga
```
