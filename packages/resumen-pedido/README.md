# @lit-roa/resumen-pedido

Resumen de pedido: subtotal, descuento, envío (o "Gratis", o "Se calcula en
el siguiente paso"), cargos extra y total, con campo de cupón opcional.
No calcula precios: los montos vienen del sitio o de la API. El total se
calcula solo si no lo indicas.

```bash
npm install @lit-roa/resumen-pedido
```

```html
<lr-resumen-pedido subtotal="527" piezas="3" envio="0" con-cupon>
  <lr-boton slot="acciones" bloque>Ir a pagar</lr-boton>
  <span slot="nota">Precios con IVA incluido.</span>
</lr-resumen-pedido>
```

## Cupones

```js
resumen.addEventListener('aplicar-cupon', async (e) => {
  resumen.cuponCargando = true;
  const r = await api.validarCupon(e.detail.codigo);
  resumen.cuponCargando = false;
  if (r.ok) {
    resumen.cuponAplicado = e.detail.codigo;
    resumen.descuento = r.descuento;
  } else {
    resumen.errorCupon = 'Ese código no existe o ya venció.';
  }
});
resumen.addEventListener('quitar-cupon', () => { resumen.cuponAplicado = ''; resumen.descuento = 0; });
```

## Propiedades

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `titulo` | `string` (vacío para ocultarlo) | `'Resumen del pedido'` |
| `subtotal` | `number` | `0` |
| `piezas` | `number` (muestra "Subtotal (3 productos)") | — |
| `envio` | `number` (`0` = Gratis; sin valor = pendiente) | — |
| `descuento` | `number` positivo | `0` |
| `cargos` | `{ concepto, monto }[]` (JSON en atributo) | `[]` |
| `total` | `number` | calculado |
| `moneda` / `mostrar-moneda` | `string` / `boolean` | `'MXN'` / `false` |
| `con-cupon` | `boolean` | `false` |
| `cupon-aplicado` / `error-cupon` | `string` | `''` |
| `cupon-cargando` | `boolean` | `false` |
| `sin-borde` | `boolean` (sin caja, para meterlo en otro panel) | `false` |

## Eventos

| Evento | `detail` |
| --- | --- |
| `aplicar-cupon` | `{ codigo }` (en mayúsculas) |
| `quitar-cupon` | `{ codigo }` |

Slots: por omisión (arriba de los montos), `acciones` y `nota`.
Estilos: `--lr-resumen-fondo`, `--lr-resumen-relleno`, `--lr-color-exito`, `::part(resumen)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/resumen-pedido
```
