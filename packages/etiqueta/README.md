# @lit-roa/etiqueta

Etiqueta corta (badge) como "Nuevo", "Oferta" o "Agotado".

```bash
npm install @lit-roa/etiqueta
```

```html
<lr-etiqueta variante="exito" punto>Disponible</lr-etiqueta>
<lr-etiqueta variante="peligro" solida>-20%</lr-etiqueta>
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `variante` | `neutral` · `primario` · `exito` · `aviso` · `peligro` · `info` | `neutral` |
| `tamano` | `chico` · `grande` | `chico` |
| `solida` | `boolean` (fondo lleno) | `false` |
| `cuadrada` | `boolean` (esquinas poco redondeadas) | `false` |
| `punto` | `boolean` (punto de color antes del texto) | `false` |

Para estilos propios usa `::part(etiqueta)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/etiqueta
```
