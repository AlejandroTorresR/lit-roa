# @lit-roa/casilla

Casilla de verificación (checkbox) o interruptor. El texto va en el slot,
así que puede llevar ligas ("Acepto el aviso de privacidad"). Nace sin
marcar, como pide la ley para el consentimiento de promociones.

```bash
npm install @lit-roa/casilla
```

```html
<lr-casilla name="promociones">Quiero recibir promociones por correo (opcional)</lr-casilla>
<lr-casilla name="factura" marcada>
  Quiero factura
  <span slot="ayuda">Usaremos los datos fiscales de tu cuenta.</span>
</lr-casilla>
<lr-casilla requerido>Acepto los <a href="/paginas/terminos">términos</a></lr-casilla>
<lr-casilla interruptor>Es para regalo</lr-casilla>
```

En Angular: `<lr-casilla [marcada]="acepto()" (change)="acepto.set($any($event.target).marcada)">`.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `marcada` | `boolean` | `false` |
| `name` / `value` | `string` (en el formulario solo va si está marcada) | `''` / `'on'` |
| `interruptor` | `boolean` (se ve como switch) | `false` |
| `error` | `string` | `''` |
| `requerido` / `deshabilitado` | `boolean` | `false` |

Evento nativo `change`; lee `marcada`.

Slots: por omisión (texto) y `ayuda` (texto suave debajo).
Estilos: `--lr-color-primario`, `--lr-color-peligro`, `::part(casilla)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/casilla
```
