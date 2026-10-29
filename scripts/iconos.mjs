#!/usr/bin/env node
// Genera packages/base/src/iconos.ts con los íconos de Tabler listados en packages/base/iconos.json.
// Uso: npm run iconos -- [nombre ...]   (ej. home menu-2 heart:filled)
// Los nombres pasados se agregan a la lista; sin argumentos solo se regenera el archivo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const rutaLista = resolve(raiz, 'packages/base/iconos.json');
const rutaSalida = resolve(raiz, 'packages/base/src/iconos.ts');
const carpetaTabler = resolve(raiz, 'node_modules/@tabler/icons/icons');

const lista = existsSync(rutaLista) ? JSON.parse(readFileSync(rutaLista, 'utf8')) : [];
const nombres = [...new Set([...lista, ...process.argv.slice(2)])].sort();

const exportes = nombres.map((entrada) => {
  const [nombre, estilo = 'outline'] = entrada.split(':');
  const archivo = resolve(carpetaTabler, estilo, `${nombre}.svg`);
  if (!existsSync(archivo)) {
    console.error(`No existe el ícono "${entrada}" (busca nombres en https://tabler.io/icons)`);
    process.exit(1);
  }
  const contenido = readFileSync(archivo, 'utf8')
    .replace(/\s*class="[^"]*"/, '')
    .replace(/width="24"\s+height="24"/, 'width="1em" height="1em" aria-hidden="true"')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/<svg\s+/, '<svg ')
    .replace(/\s*>\s*/g, '>')
    .trim();
  const sufijo = estilo === 'filled' ? '-filled' : '';
  const variable = 'icono' + `${nombre}${sufijo}`.replace(/(^|-)([a-z0-9])/g, (_, __, letra) => letra.toUpperCase());
  return `export const ${variable} = html\`${contenido}\`;`;
});

writeFileSync(
  rutaSalida,
  `// Archivo generado por scripts/iconos.mjs a partir de @tabler/icons (MIT). No editar a mano.
import { html } from 'lit';

${exportes.join('\n')}
`,
);
writeFileSync(rutaLista, JSON.stringify(nombres, null, 2) + '\n');
console.log(`Generados ${nombres.length} íconos en packages/base/src/iconos.ts`);
