# lit-roa

Librería de componentes web hechos con [Lit](https://lit.dev) para armar los
sitios de los comercios. Es un solo repositorio (monorepo con npm workspaces),
pero **cada componente es un paquete npm independiente**: tiene su propia
versión, se publica por separado y cada sitio instala solo los que usa.

```
packages/
  base/               @lit-roa/base: tokens de diseño, estilos y utilidades
  tarjeta-producto/   @lit-roa/tarjeta-producto: <lr-tarjeta-producto>
    src/              código del componente (lo que se publica)
    demo/             página para probarlo de forma aislada
    stories/          sus variantes en el catálogo (Storybook)
scripts/
  nuevo-componente.mjs
```

## Requisitos

Node 22 (ver `.nvmrc`).

```bash
npm install
```

## Levantar un componente por separado

Cada componente tiene su propia página demo con recarga en caliente:

```bash
npm run dev -w @lit-roa/tarjeta-producto
```

El demo usa el código fuente de `base` y de los demás componentes del repo,
así que si cambias un token en `base` lo ves al momento, sin compilar nada.

## Catálogo de componentes (Storybook)

Todos los componentes, con sus variantes, controles para cambiar sus
propiedades en vivo y la tabla de propiedades, eventos, slots y variables CSS,
en una sola página:

**https://alejandrotorresr.github.io/lit-roa/**

Se vuelve a publicar solo en cada push a `main` (también al publicar versiones
en npm), así que siempre muestra la última versión. Para verlo en local:

```bash
npm run catalogo          # http://localhost:6006
npm run catalogo:build    # lo compila en storybook-static/
```

- Las historias de cada componente viven en `packages/<nombre>/stories/` (no se
  publican en npm). Usan el código fuente, como los demos.
- La documentación sale del JSDoc del código: `npm run manifiesto` genera
  `custom-elements.json` (propiedades, `@fires`, `@slot`, `@cssprop` y las
  variables `--lr-…` que usa cada componente).
- Para que un componente nuevo salga en el catálogo, agrega sus variantes en su
  archivo de historias (`npm run nuevo` ya crea uno de ejemplo).

## Crear un componente

```bash
npm run nuevo -- galeria-imagenes
npm install
npm run dev -w @lit-roa/galeria-imagenes
```

Crea `packages/galeria-imagenes` con la etiqueta `<lr-galeria-imagenes>`, su
demo, su README y lo agrega a la compilación. Todas las etiquetas llevan el
prefijo `lr-` para no chocar con otros componentes del sitio.

## Compilar

```bash
npm run build
```

Compila todos los paquetes con TypeScript (`dist/` de cada uno) en el orden
correcto según sus dependencias.

## Publicar en npm

Las versiones se manejan con [Changesets](https://github.com/changesets/changesets).

1. Haz tus cambios en una rama.
2. Corre `npm run cambio`, elige los paquetes que cambiaste y el tipo de cambio:
   - `patch` (0.1.0 → 0.1.1): arreglos que no cambian cómo se usa.
   - `minor` (0.1.0 → 0.2.0): algo nuevo que no rompe lo existente.
   - `major` (0.1.0 → 1.0.0): cambios que obligan a ajustar los sitios.
3. Sube el archivo que se crea en `.changeset/` junto con tu PR y haz merge.
4. GitHub Actions abre un PR llamado **Publicar versiones** con los números de
   versión y los CHANGELOG actualizados. Al hacer merge de ese PR se publican
   en npm solo los paquetes que cambiaron.

Si un componente depende de otro (por ejemplo de `base`) y ese otro cambia,
Changesets también sube la versión del que depende.

Un componente nuevo nace en la versión `0.1.0` y se publica con el primer
merge a `main`.

### Configuración inicial (una sola vez)

1. En [npmjs.com](https://www.npmjs.com), crea la organización `lit-roa`
   (gratis para paquetes públicos) o usa tu usuario como scope.
2. Crea un token: *Access Tokens → Generate New Token → Granular Access Token*,
   con permiso de lectura y escritura sobre los paquetes del scope.
3. En GitHub, en este repo: *Settings → Secrets and variables → Actions →
   New repository secret*, con nombre `NPM_TOKEN` y el token como valor.
4. En *Settings → Actions → General*, activa **Allow GitHub Actions to create
   and approve pull requests** para que pueda abrir el PR de versiones.

## Usar los componentes en un sitio

### Angular (sitios hechos con init-template)

```bash
npm install @lit-roa/tarjeta-producto
```

En el componente que lo usa:

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import '@lit-roa/tarjeta-producto';
import type { DetalleAgregar } from '@lit-roa/tarjeta-producto';

@Component({
  selector: 'app-catalogo',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    @for (p of productos(); track p.id) {
      <lr-tarjeta-producto
        [idProducto]="p.id"
        [nombre]="p.nombre"
        [precio]="p.precio"
        [imagen]="p.imagenes[0]"
        [href]="'/productos/' + p.slug"
        (agregar-al-carrito)="agregar($event)"
      ></lr-tarjeta-producto>
    }
  `,
})
export class CatalogoComponent {
  agregar(evento: Event) {
    const { id, cantidad } = (evento as CustomEvent<DetalleAgregar>).detail;
    // ... agregar al carrito con el servicio de core/
  }
}
```

`CUSTOM_ELEMENTS_SCHEMA` le dice a Angular que acepte etiquetas que no son
componentes de Angular. Las propiedades se pasan con `[propiedad]` y los
eventos se escuchan con `(nombre-evento)`.

### Personalizar el diseño por sitio

Cada sitio cambia colores, tipografía y redondeo con variables CSS en su
`styles.css`, sin tocar los componentes:

```css
:root {
  --lr-color-primario: #0f766e;
  --lr-radio: 0.25rem;
  --lr-fuente: 'Inter', sans-serif;
}
```

La lista completa está en [packages/base](packages/base/README.md).

### HTML, WordPress u otras tecnologías

Sin herramientas de compilación, se pueden cargar desde un CDN:

```html
<script type="module" src="https://esm.run/@lit-roa/tarjeta-producto"></script>

<lr-tarjeta-producto nombre="Café" precio="189"></lr-tarjeta-producto>
```

### Actualizar los componentes en un sitio

```bash
npm update @lit-roa/tarjeta-producto
```

Con el rango `^` que pone `npm install`, `npm update` toma los `patch` y
`minor` nuevos; un `major` hay que instalarlo a propósito
(`npm install @lit-roa/tarjeta-producto@latest`).
