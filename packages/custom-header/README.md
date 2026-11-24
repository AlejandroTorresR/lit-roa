# @lit-roa/custom-header

Encabezado de la tienda: logo, ligas con submenús o mega menú, buscador,
notificaciones, cuenta y carrito. En pantallas angostas cambia a menú lateral
(ahí va la cuenta, para no llenar el encabezado de botones), y puede quedarse
pegado arriba y hacerse más bajo al hacer scroll.

Las ligas, el logo, la cuenta y el carrito no navegan solos: emiten eventos
y el sitio decide qué hacer (ctrl/cmd + clic sí abre la liga en otra pestaña).

```bash
npm install @lit-roa/custom-header
```

```html
<lr-custom-header nombre="Café Roa" logo="/logo.svg" piezas="3" pegajoso ocultar-al-bajar>
  <lr-barra-anuncio slot="anuncio" texto="Envío gratis desde $999"></lr-barra-anuncio>
</lr-custom-header>
```

```ts
header.ligas = [
  { texto: 'Inicio', href: '/' },
  {
    texto: 'Café',
    href: '/cafe',
    columnas: [
      { titulo: 'Por tipo', ligas: [{ texto: 'Grano entero', href: '/cafe/grano' }] },
      { titulo: 'Por origen', ligas: [{ texto: 'Chiapas', href: '/cafe/chiapas' }] },
    ],
    promo: { titulo: 'Nueva cosecha', texto: 'Tueste medio', imagen: '/img/promo.jpg', href: '/cafe/chiapas' },
  },
  { texto: 'Accesorios', hijos: [{ texto: 'Molinos', href: '/accesorios/molinos' }] },
];

header.addEventListener('navegar', (e) => router.navigateByUrl(e.detail.liga.href));
header.addEventListener('abrir-carrito', () => abrirCarrito());
header.addEventListener('abrir-cuenta', () => router.navigateByUrl('/cuenta'));
header.addEventListener('abrir-notificaciones', () => router.navigateByUrl('/notificaciones'));
header.addEventListener('buscar-texto', async (e) => (header.sugerencias = await buscar(e.detail.texto)));
```

Cada liga puede tener `hijos` (submenú sencillo) o `columnas` (mega menú, con
`promo` opcional). En celular ambos se muestran como acordeón.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `logo` · `nombre` | `string` | `''` |
| `href-inicio` | `string` | `'/'` |
| `ligas` | `LigaHeader[]` (JSON) | `[]` |
| `piezas` | `number` (globito del carrito) | `0` |
| `usuario` | `string` (vacío = "Entrar") | `''` |
| `con-avisos` | `boolean` (muestra la campana; por ejemplo, solo con sesión) | `false` |
| `avisos` | `number` (notificaciones sin leer, globito de la campana) | `0` |
| `texto-avisos` | `string` | `'Notificaciones'` |
| `texto-entrar` · `texto-cuenta` | `string` | `'Entrar'` · `'Mi cuenta y pedidos'` |
| `sin-buscador` | `boolean` | `false` |
| `sin-carrito` · `sin-cuenta` | `boolean` (oculta el carrito o la cuenta, p. ej. en una tienda que solo muestra catálogo) | `false` |
| `placeholder-buscador` | `string` | `'Buscar en la tienda'` |
| `sugerencias` | `Sugerencia[]` (ver `lr-buscador`) | `[]` |
| `buscando` | `boolean` | `false` |
| `pegajoso` | `boolean` (pegado arriba; se hace más bajo al bajar) | `false` |
| `ocultar-al-bajar` | `boolean` (con `pegajoso`) | `false` |
| `ancho-celular` | `number` (px; debajo usa la vista de celular) | `900` |

Eventos: `navegar` con `{ liga }`, `abrir` y `cerrar` (del menú de celular), `abrir-carrito`, `abrir-cuenta`, `abrir-notificaciones`, y los del
buscador: `buscar-texto`, `buscar` y `elegir-sugerencia`.

Métodos: `abrirMenu()` y `cerrarMenu()`.

El menú de celular es [`lr-menu-lateral`](../menu-lateral): sus colores se
cambian con las variables `--lr-menu-*` (la cabecera toma `--lr-header-fondo` y
`--lr-header-texto`). Si el sitio solo quiere el menú, sin el encabezado, puede
usar `lr-menu-lateral` directamente.

Slots: `anuncio` (arriba de todo), `carrito` (reemplaza el botón, por ejemplo
con `<lr-mini-carrito>`) y `menu-pie` (abajo del menú de celular).

Estilos: `--lr-header-fondo` y `--lr-header-texto` (también la cabecera del menú de celular), `--lr-header-alto`,
`--lr-header-alto-compacto`, `--lr-header-ancho`, `--lr-header-globo`,
`--lr-header-avatar`, `--lr-header-promo-fondo`, `--lr-header-capa`,
`::part(header)`, `::part(logo)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/custom-header
```
