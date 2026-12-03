import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { UserConfig } from 'vite';

const raiz = fileURLToPath(new URL('.', import.meta.url));
const carpetaPaquetes = resolve(raiz, 'packages');

/**
 * Apunta cada paquete del monorepo a su código fuente (src/index.ts),
 * así el demo de un componente usa los cambios de `base` u otros
 * componentes al momento, sin compilarlos antes.
 */
export function aliasDelMonorepo(): Record<string, string> {
  const alias: Record<string, string> = {};
  for (const carpeta of readdirSync(carpetaPaquetes)) {
    const archivoPaquete = resolve(carpetaPaquetes, carpeta, 'package.json');
    const entrada = resolve(carpetaPaquetes, carpeta, 'src/index.ts');
    if (!existsSync(archivoPaquete) || !existsSync(entrada)) continue;
    const { name } = JSON.parse(readFileSync(archivoPaquete, 'utf8'));
    alias[name] = entrada;
  }
  return alias;
}

/** Configuración de Vite compartida por el demo de cada componente. */
export function configDemo(): UserConfig {
  return {
    root: 'demo',
    resolve: { alias: aliasDelMonorepo() },
    server: { open: true },
  };
}
