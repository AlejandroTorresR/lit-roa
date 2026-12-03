import { readFileSync } from 'node:fs';

// Genera custom-elements.json (propiedades, eventos, slots y variables CSS de
// cada componente) a partir del código. Storybook lo usa para la documentación
// y los controles. Se corre con `npm run manifiesto`.

/** Cambia los alias de tipo (`type Tamano = 'chico' | 'grande'`) por su valor, para que Storybook arme selectores. */
function resolverAlias() {
  const alias = new Map();
  return {
    name: 'lr-resolver-alias',
    analyzePhase({ ts, node }) {
      if (ts.isTypeAliasDeclaration(node)) alias.set(node.name.getText(), node.type.getText());
    },
    packageLinkPhase({ customElementsManifest }) {
      const resolver = (texto) => {
        let actual = texto;
        for (let i = 0; i < 3; i++) actual = actual.replace(/\b[A-Z]\w*\b/g, (n) => alias.get(n) ?? n);
        return actual.replace(/\s+/g, ' ');
      };
      for (const modulo of customElementsManifest.modules) {
        for (const d of modulo.declarations ?? []) {
          for (const m of d.members ?? []) {
            if (m.type?.text && /^[\w\s|'"-]+$/.test(m.type.text)) m.type.text = resolver(m.type.text);
          }
        }
      }
    },
  };
}

/** Agrega como variables CSS las `var(--lr-…, respaldo)` que usa cada componente y no están documentadas con @cssprop. */
function variablesCss() {
  return {
    name: 'lr-variables-css',
    packageLinkPhase({ customElementsManifest }) {
      for (const moduleDoc of customElementsManifest.modules) agregar(moduleDoc);
    },
  };
  function agregar(moduleDoc) {
    const texto = readFileSync(moduleDoc.path, 'utf8');
    const encontradas = new Map();
    for (const [, nombre, respaldo] of texto.matchAll(/var\((--lr-[\w-]+)\s*(?:,\s*([^;`]*?))?\)(?=[\s;,)`]|$)/g)) {
      if (!encontradas.has(nombre)) encontradas.set(nombre, respaldo?.trim());
    }
    if (!encontradas.size) return;
    for (const d of moduleDoc.declarations ?? []) {
      if (!d.tagName) continue;
      d.cssProperties ??= [];
      const yaDocumentadas = new Set(d.cssProperties.map((p) => p.name));
      for (const [nombre, respaldo] of encontradas) {
        if (yaDocumentadas.has(nombre)) continue;
        d.cssProperties.push({ name: nombre, ...(respaldo ? { default: respaldo } : {}) });
      }
    }
  }
}

export default {
  globs: ['packages/*/src/**/*.ts'],
  exclude: ['packages/base/**', '**/*.d.ts'],
  outdir: '.',
  litelement: true,
  plugins: [resolverAlias(), variablesCss()],
};
