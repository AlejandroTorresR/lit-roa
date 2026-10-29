# @lit-roa/pestanas

Pestañas (Descripción · Preparación · Envíos) que se vuelven acordeón cuando el
espacio es angosto. Cada sección es un `<lr-panel titulo="…">`. Se maneja con
teclado (flechas, Inicio y Fin) y sigue el patrón ARIA de pestañas.

```bash
npm install @lit-roa/pestanas
```

```html
<lr-pestanas>
  <lr-panel titulo="Descripción">…</lr-panel>
  <lr-panel titulo="Preparación">…</lr-panel>
  <lr-panel titulo="Envíos y devoluciones">…</lr-panel>
</lr-pestanas>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `modo` | `auto` · `pestanas` · `acordeon` | `auto` |
| `ancho-acordeon` | `number` (px; debajo de esto `auto` usa acordeón) | `600` |
| `activa` | `number` | `0` |
| `multiples` | `boolean` (acordeón con varias abiertas) | `false` |
| `etiqueta` | `string` | `'Información del producto'` |

Evento: `cambio-pestana` con `{ indice }`; en acordeón también `abierta`.

Estilos: `--lr-pestanas-activa`, `--lr-pestanas-relleno`.

## Desarrollo

```bash
npm run dev -w @lit-roa/pestanas
```
