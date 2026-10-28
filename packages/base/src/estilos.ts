import { css } from 'lit';

/**
 * Tokens de diseño. Cada sitio los cambia definiendo las variables
 * `--lr-*` en su CSS global (por ejemplo en `:root`), sin tocar los
 * componentes. Los valores de aquí son solo el respaldo.
 */
export const tokens = css`
  :host {
    --_color-primario: var(--lr-color-primario, #1d4ed8);
    --_color-sobre-primario: var(--lr-color-sobre-primario, #ffffff);
    --_color-texto: var(--lr-color-texto, #111827);
    --_color-texto-suave: var(--lr-color-texto-suave, #6b7280);
    --_color-fondo: var(--lr-color-fondo, #ffffff);
    --_color-borde: var(--lr-color-borde, #e5e7eb);
    --_radio: var(--lr-radio, 0.75rem);
    --_espacio: var(--lr-espacio, 1rem);
    --_fuente: var(--lr-fuente, system-ui, sans-serif);
    --_sombra: var(--lr-sombra, 0 1px 3px rgb(0 0 0 / 0.1));
  }
`;

/** Reinicio mínimo que comparten todos los componentes. */
export const estilosBase = css`
  :host {
    box-sizing: border-box;
    font-family: var(--_fuente);
    color: var(--_color-texto);
  }
  :host([hidden]) {
    display: none;
  }
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
`;
