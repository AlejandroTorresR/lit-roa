# @lit-roa/galeria

Galería para la página de producto: imagen principal con flechas,
miniaturas, zoom al pasar el mouse y vista a pantalla completa (con
flechas y Esc). En celular se desliza con el dedo y muestra puntos.

```bash
npm install @lit-roa/galeria
```

```html
<lr-galeria nombre="Taza de barro"></lr-galeria>
<script>
  document.querySelector('lr-galeria').imagenes = [
    { src: '/img/taza-800.jpg', grande: '/img/taza-1600.jpg' },
    { src: '/img/taza-2-800.jpg' },
  ];
</script>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `imagenes` | `{ src, alt?, grande? }[]` (JSON en atributo) | `[]` |
| `indice` | `number` | `0` |
| `nombre` | `string` (texto alternativo cuando no hay `alt`) | `''` |
| `sin-zoom` | `boolean` | `false` |

Método `ir(indice)`. Evento `cambio-imagen` con `{ indice }`; úsalo, por
ejemplo, para cambiar de imagen al elegir un color en `lr-variantes`.

Estilos: `--lr-galeria-proporcion` (1), `--lr-galeria-ajuste` (`cover`),
`--lr-galeria-fondo`, `--lr-galeria-miniatura`.

## Desarrollo

```bash
npm run dev -w @lit-roa/galeria
```
