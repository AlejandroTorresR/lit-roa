# @lit-roa/marcas

Cinta de logos de marcas que se mueve sin parar y en ciclo infinito. Funciona
solo con CSS, sin librerías. Se pausa con el mouse encima o al enfocar una
liga. Si la persona prefiere menos movimiento, los logos se quedan quietos y se
acomodan en varias filas. Si hay pocas marcas, se repiten para que la cinta
nunca quede con hueco.

```bash
npm install @lit-roa/marcas
```

```ts
import '@lit-roa/marcas';

cinta.marcas = [
  { src: '/marcas/altura.svg', alt: 'Café Altura', href: '/marcas/altura' },
  { src: '/marcas/moka.png', alt: 'Moka' },
];
```

```html
<!-- Angular -->
<lr-marcas [marcas]="marcas" gris></lr-marcas>

<!-- HTML -->
<lr-marcas marcas='[{"src":"/marcas/altura.svg","alt":"Café Altura"}]'></lr-marcas>
```

| Atributo / propiedad | Tipo | Por omisión |
| --- | --- | --- |
| `marcas` | `{ src, alt, href? }[]` | `[]` |
| `velocidad` | `number` (píxeles por segundo) | `40` |
| `direccion` | `'izquierda' \| 'derecha'` | `'izquierda'` |
| `gris` | `boolean` (en gris; a color al pasar el mouse) | `false` |
| `pausado` | `boolean` | `false` |
| `etiqueta` | `string` (nombre para lectores de pantalla) | `'Marcas'` |

Estilos: `--lr-marcas-alto` (alto de los logos, `3rem`), `--lr-marcas-ancho-max`
(`10rem`), `--lr-marcas-espacio` (entre logos, `3rem`), `--lr-marcas-borde`
(desvanecido en las orillas, `4rem`; `0` lo quita).

## Desarrollo

```bash
npm run dev -w @lit-roa/marcas
```
