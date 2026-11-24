# @lit-roa/menu-lateral

## 0.2.0

### Minor Changes

- 0297efd: Variable `--lr-menu-submenu-fondo` para el fondo de un submenú abierto (por omisión transparente, se ve igual) y atributo `desplegar-primero` para mostrar abierto desde el inicio el primer submenú.

  El menú ahora también se cierra con animación (el panel sale hacia la izquierda y el fondo se desvanece), con el botón, Escape, clic en el fondo o al navegar; con `prefers-reduced-motion` se cierra sin animación. El fondo también aparece con un desvanecido al abrir. Lo hereda el menú de celular de `lr-custom-header`.
