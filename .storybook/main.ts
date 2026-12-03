import type { StorybookConfig } from '@storybook/web-components-vite';
import type { Plugin } from 'vite';
import { aliasDelMonorepo } from '../vite.config.base.ts';

/**
 * Los package.json marcan solo `dist/` con efectos secundarios; sin esto, el
 * build de Storybook quita los `import '@lit-roa/x'` del código fuente y las
 * etiquetas no se registran.
 */
function registrarComponentes(): Plugin {
  return {
    name: 'lr-registrar-componentes',
    transform(codigo, id) {
      if (/[\\/]packages[\\/][^\\/]+[\\/]src[\\/]/.test(id)) return { code: codigo, map: null, moduleSideEffects: true };
    },
  };
}

const config: StorybookConfig = {
  stories: ['./*.mdx', '../packages/*/stories/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/web-components-vite',
  core: { disableTelemetry: true },
  // Las historias usan el código fuente de cada paquete (igual que los demos).
  viteFinal: (config) => ({
    ...config,
    resolve: { ...config.resolve, alias: { ...(config.resolve?.alias as object), ...aliasDelMonorepo() } },
    plugins: [...(config.plugins ?? []), registrarComponentes()],
  }),
};

export default config;
