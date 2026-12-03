#!/usr/bin/env node
// Crea un componente nuevo en packages/<nombre> listo para desarrollar y publicar.
// Uso: npm run nuevo -- <nombre-en-kebab-case>
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const nombre = process.argv[2];

if (!nombre || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(nombre)) {
  console.error('Uso: npm run nuevo -- <nombre-en-kebab-case>   (ej. galeria-imagenes)');
  process.exit(1);
}

const carpeta = resolve(raiz, 'packages', nombre);
if (existsSync(carpeta)) {
  console.error(`Ya existe packages/${nombre}`);
  process.exit(1);
}

const leerJson = (ruta) => JSON.parse(readFileSync(ruta, 'utf8'));
const base = leerJson(resolve(raiz, 'packages/base/package.json'));
const scope = base.name.split('/')[0];
const lit = base.dependencies.lit;
const etiqueta = `lr-${nombre}`;
const clase = 'Lr' + nombre.replace(/(^|-)([a-z0-9])/g, (_, __, letra) => letra.toUpperCase());
const paquete = `${scope}/${nombre}`;

const archivos = {
  'package.json': JSON.stringify(
    {
      name: paquete,
      version: '0.1.0',
      description: '',
      type: 'module',
      main: './dist/index.js',
      types: './dist/index.d.ts',
      exports: { '.': { types: './dist/index.d.ts', default: './dist/index.js' } },
      files: ['dist', 'src'],
      sideEffects: ['./dist/*.js'],
      scripts: { dev: 'vite', build: 'tsc -b' },
      dependencies: { [base.name]: `^${base.version}`, lit },
      license: 'MIT',
    },
    null,
    2,
  ) + '\n',
  'tsconfig.json': `{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"],
  "references": [{ "path": "../base" }]
}
`,
  'vite.config.ts': `import { defineConfig } from 'vite';
import { configDemo } from '../../vite.config.base.ts';

export default defineConfig(configDemo());
`,
  'src/index.ts': `export { ${clase} } from './${nombre}.js';
`,
  [`src/${nombre}.ts`]: `import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { estilosBase, tokens } from '${base.name}';

/**
 * TODO: describe el componente.
 */
@customElement('${etiqueta}')
export class ${clase} extends LitElement {
  static override styles = [
    tokens,
    estilosBase,
    css\`
      :host {
        display: block;
      }
    \`,
  ];

  @property() titulo = '${etiqueta}';

  override render() {
    return html\`<p>\${this.titulo}</p>\`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    '${etiqueta}': ${clase};
  }
}
`,
  'demo/index.html': `<!doctype html>
<html lang="es-MX">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Demo · ${etiqueta}</title>
    <style>
      body {
        margin: 0;
        padding: 2rem 1rem;
        font-family: system-ui, sans-serif;
      }
    </style>
    <script type="module" src="./demo.ts"></script>
  </head>
  <body>
    <${etiqueta}></${etiqueta}>
  </body>
</html>
`,
  'demo/demo.ts': `import '${paquete}';
`,
  [`stories/${nombre}.stories.ts`]: `import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '${paquete}';
import paquete from '../package.json';
import { docsDe } from '../../../.storybook/manifiesto';

// TODO: elige la sección del catálogo (Básicos, Formularios, Catálogo, Carrito y pedidos,
// Navegación, Portada y promociones, Avisos y ventanas) y agrega una historia por variante.
const meta: Meta = {
  title: 'Básicos/${nombre}',
  id: '${nombre}',
  component: '${etiqueta}',
  parameters: docsDe(paquete, '${etiqueta}'),
  args: { titulo: '${etiqueta}' },
};
export default meta;
type Historia = StoryObj;

export const Interactivo: Historia = {};

export const Variantes: Historia = {
  render: () => html\`<div class="fila"><${etiqueta}></${etiqueta}></div>\`,
};
`,
  'README.md': `# ${paquete}

TODO: describe el componente.

\`\`\`bash
npm install ${paquete}
\`\`\`

\`\`\`ts
import '${paquete}';
\`\`\`

\`\`\`html
<${etiqueta}></${etiqueta}>
\`\`\`

## Desarrollo

\`\`\`bash
npm run dev -w ${paquete}
\`\`\`
`,
};

for (const [ruta, contenido] of Object.entries(archivos)) {
  const destino = resolve(carpeta, ruta);
  mkdirSync(resolve(destino, '..'), { recursive: true });
  writeFileSync(destino, contenido);
}

// Lo agrega a la compilación del monorepo.
const rutaTsconfig = resolve(raiz, 'tsconfig.json');
const tsconfig = leerJson(rutaTsconfig);
tsconfig.references.push({ path: `packages/${nombre}` });
writeFileSync(rutaTsconfig, JSON.stringify(tsconfig, null, 2) + '\n');

console.log(`
Listo: packages/${nombre} (<${etiqueta}>)

Siguientes pasos:
  npm install
  npm run dev -w ${paquete}

Agrega sus variantes en packages/${nombre}/stories/ para que salgan en el catálogo.
Al hacer merge a main se publica ${paquete}@0.1.0 en npm.
Para cambios posteriores: npm run cambio
`);
