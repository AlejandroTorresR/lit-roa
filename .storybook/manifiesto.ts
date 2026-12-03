// Lee custom-elements.json (lo genera `npm run manifiesto`) y lo convierte en
// controles y tablas de Storybook, con los nombres de propiedad de cada componente.
import type { ArgTypes, Parameters } from '@storybook/web-components-vite';
import manifiesto from '../custom-elements.json';

interface Campo {
  kind: string;
  name: string;
  privacy?: string;
  static?: boolean;
  readonly?: boolean;
  attribute?: string;
  description?: string;
  default?: string;
  type?: { text: string };
}
interface Declaracion {
  tagName?: string;
  description?: string;
  members?: Campo[];
  events?: { name: string; description?: string; type?: { text: string } }[];
  slots?: { name: string; description?: string }[];
  cssProperties?: { name: string; description?: string; default?: string }[];
}

const declaraciones = new Map<string, Declaracion>();
for (const modulo of (manifiesto as { modules: { declarations?: Declaracion[] }[] }).modules) {
  for (const d of modulo.declarations ?? []) if (d.tagName) declaraciones.set(d.tagName, d);
}

/** Propiedades públicas que se pueden poner desde el sitio. */
export function camposDe(etiqueta: string): Map<string, Campo> {
  const campos = (declaraciones.get(etiqueta)?.members ?? []).filter(
    (m) => m.kind === 'field' && !m.static && !m.privacy && !m.readonly && !m.name.startsWith('#') && m.type,
  );
  return new Map(campos.map((c) => [c.name, c]));
}

export function eventosDe(etiqueta: string): string[] {
  return (declaraciones.get(etiqueta)?.events ?? []).map((e) => e.name);
}

/** Todos los eventos de todos los componentes, para mostrarlos en la pestaña Actions. */
export function todosLosEventos(): string[] {
  return [...new Set([...declaraciones.keys()].flatMap(eventosDe))];
}

export function descripcionDe(etiqueta: string): string {
  return declaraciones.get(etiqueta)?.description ?? '';
}

/** Opciones de un tipo como `'chico' | 'mediano' | 'grande'`. */
function opcionesDe(tipo: string): string[] | null {
  const partes = tipo.split('|').map((p) => p.trim()).filter((p) => p !== 'undefined');
  if (partes.length < 2 || !partes.every((p) => /^'[^']*'$/.test(p))) return null;
  return partes.map((p) => p.slice(1, -1));
}

function controlDe(tipo: string): ArgTypes[string]['control'] {
  const limpio = tipo.replace(/\s*\|\s*undefined/, '').trim();
  if (limpio === 'boolean') return 'boolean';
  if (limpio === 'number') return 'number';
  if (limpio === 'string') return 'text';
  const opciones = opcionesDe(limpio);
  if (opciones) return opciones.length <= 4 ? { type: 'inline-radio' } : { type: 'select' };
  return 'object';
}

export function argTypesDe(etiqueta: string): ArgTypes {
  const d = declaraciones.get(etiqueta);
  if (!d) return {};
  const argTypes: ArgTypes = {};
  for (const c of camposDe(etiqueta).values()) {
    const tipo = c.type!.text;
    const opciones = opcionesDe(tipo.replace(/\s*\|\s*undefined/, ''));
    const atributo = c.attribute ? `Atributo \`${c.attribute}\`.` : 'Solo como propiedad (JavaScript).';
    argTypes[c.name] = {
      name: c.name,
      description: [c.description, atributo].filter(Boolean).join(' '),
      control: controlDe(tipo),
      ...(opciones ? { options: opciones } : {}),
      table: { category: 'Propiedades', type: { summary: tipo }, defaultValue: c.default ? { summary: c.default } : undefined },
    };
  }
  for (const e of d.events ?? []) {
    argTypes[`evento:${e.name}`] = {
      name: e.name,
      description: e.description,
      control: false,
      table: { category: 'Eventos', type: e.type ? { summary: e.type.text } : undefined },
    };
  }
  for (const s of d.slots ?? []) {
    argTypes[`slot:${s.name || 'principal'}`] = {
      name: s.name || '(principal)',
      description: s.description,
      control: false,
      table: { category: 'Slots' },
    };
  }
  for (const v of d.cssProperties ?? []) {
    argTypes[`css:${v.name}`] = {
      name: v.name,
      description: v.description,
      control: false,
      table: { category: 'Variables CSS', defaultValue: v.default ? { summary: v.default } : undefined },
    };
  }
  return argTypes;
}

interface Paquete {
  name: string;
  version: string;
  description?: string;
}

/**
 * Texto de la página de documentación: cómo instalarlo, la versión publicada
 * y la descripción que viene del JSDoc del componente.
 */
export function docsDe(paquete: Paquete, ...etiquetas: string[]): Parameters {
  const npm = `https://www.npmjs.com/package/${paquete.name}`;
  const partes = [
    `**[${paquete.name}](${npm})** · versión ${paquete.version}`,
    '```bash\nnpm i ' + paquete.name + '\n```',
    '```ts\nimport \'' + paquete.name + '\';\n```',
    ...etiquetas.map((e) => (etiquetas.length > 1 ? `#### \`<${e}>\`\n\n` : '') + descripcionDe(e)),
  ];
  return { docs: { description: { component: partes.join('\n\n') } } };
}
