# @lit-roa/menu-lateral

Menú lateral (cajón) que entra desde la izquierda: cabecera con logo y botón de
cerrar, ligas con submenús en acordeón y un pie libre. Se abre como diálogo
modal, en la capa superior de la página, así que funciona igual en celular y en
escritorio sin importar dónde esté la etiqueta. Es el mismo menú que usa
`lr-custom-header` en celular, y se puede usar solo con el encabezado propio
del sitio.

Las ligas no navegan solas: emiten `navegar` y el sitio decide (ctrl/cmd + clic
sí abre la liga en otra pestaña).

```bash
npm install @lit-roa/menu-lateral
```

```html
<button id="abrir-menu">Menú</button>
<lr-menu-lateral nombre="Duelist" logo="/logo.svg">
  <div slot="pie">Privacidad · Términos</div>
</lr-menu-lateral>
```

```ts
import '@lit-roa/menu-lateral';

const menu = document.querySelector('lr-menu-lateral')!;
menu.ligas = [
  { texto: 'Comunidad', hijos: [{ texto: 'Tienda', href: '/tienda' }, { texto: 'Eventos', href: '/eventos' }] },
  { texto: 'Admin', hijos: [{ grupo: 'Contenido' }, { texto: 'Todos los eventos', href: '/eventos/todos' }] },
  { texto: 'Contacto', href: '/contacto' },
];
document.querySelector('#abrir-menu')!.addEventListener('click', () => menu.abrir());
menu.addEventListener('navegar', (e) => router.navigateByUrl(e.detail.liga.href));
```

Cada liga puede tener `hijos` (acordeón). Un `{ grupo: 'Título' }` dentro de
`hijos` pinta un subtítulo. Si la liga con hijos tiene `href`, al final del
submenú sale "Ver todo …".

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `ligas` | `LigaMenu[]` (JSON) | `[]` |
| `logo` · `nombre` | `string` | `''` |
| `href-inicio` | `string` | `'/'` |
| `abierto` | `boolean` (se refleja) | `false` |
| `desplegar-primero` | `boolean` (abre desde el inicio el primer submenú) | `false` |
| `texto-ver-todo` | `string` | `'Ver todo'` |
| `texto-menu` · `texto-cerrar` | `string` | `'Menú'` · `'Cerrar menú'` |

Métodos: `abrir()`, `cerrar()` y `desplegar(...indices)` (abre submenús).

Eventos: `navegar` con `{ liga }` (también al tocar el logo, con `id: 'inicio'`), `abrir` y `cerrar`.

Slot: `pie` (abajo del menú; si está vacío no se muestra).

## Colores

| Variable | Por omisión |
| --- | --- |
| `--lr-menu-fondo` | `#ffffff` |
| `--lr-menu-texto` (ligas principales) | `#111827` |
| `--lr-menu-texto-sub` (ligas de submenú) | `#374151` |
| `--lr-menu-grupo` (subtítulos) | `#6b7280` |
| `--lr-menu-linea` (separadores) | `#f3f4f6` |
| `--lr-menu-linea-pie` | `#e5e7eb` |
| `--lr-menu-hover` (fondo al pasar el mouse) | `transparent` |
| `--lr-menu-submenu-fondo` (fondo de un submenú abierto) | `transparent` |
| `--lr-menu-cabecera-fondo` · `--lr-menu-cabecera-texto` | `--lr-header-fondo` · `--lr-header-texto` (o `#292929` · `#ffffff`) |
| `--lr-menu-capa` (fondo detrás del menú) | `rgb(0 0 0 / 0.45)` |
| `--lr-menu-ancho` | `min(86vw, 21rem)` |

Partes: `::part(panel)`, `::part(cabecera)`, `::part(logo)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/menu-lateral
```
