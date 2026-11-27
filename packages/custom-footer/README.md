# @lit-roa/custom-footer

Footer genérico y responsive: logo, descripción, redes sociales, grupos de
enlaces, contacto, © con el año automático y logos de métodos de pago. En
pantallas angostas (ventana de 700 px o menos, igual que una media query) pasa a una
columna y cada grupo de enlaces se vuelve un acordeón.

```bash
npm install @lit-roa/custom-footer
```

```ts
import '@lit-roa/custom-footer';
```

## Enlaces: el componente no navega

Al tocar un enlace (o el logo) se lanza el evento `clic-enlace` y el sitio
decide qué hacer: cambiar de ruta con `href` o abrir una modal según `id`.
Ctrl/Cmd + clic sí abre el `href` en otra pestaña. Las redes sociales sí son
ligas normales y se abren en otra pestaña.

## Uso en Angular

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { Router } from '@angular/router';
import '@lit-roa/custom-footer';
import type { DetalleClicEnlace, GrupoFooter, RedFooter } from '@lit-roa/custom-footer';

@Component({
  selector: 'app-pie',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <lr-custom-footer
      nombre="Café La Roa"
      logo="/logo.svg"
      descripcion="Café de especialidad de Chiapas."
      [grupos]="grupos"
      [redes]="redes"
      [contacto]="{ telefono: '222 123 4567', correo: 'hola@cafelaroa.mx' }"
      [metodosPago]="['visa', 'mastercard', 'amex', 'mercado-pago']"
      (clic-enlace)="alClic($event)"
    ></lr-custom-footer>
  `,
})
export class PieComponent {
  private router = inject(Router);

  grupos: GrupoFooter[] = [
    { titulo: 'Tienda', enlaces: [{ texto: 'Productos', href: '/productos' }] },
    { titulo: 'Legal', enlaces: [{ texto: 'Términos y condiciones', id: 'terminos' }] },
  ];

  redes: RedFooter[] = [{ red: 'instagram', url: 'https://instagram.com/cafelaroa' }];

  alClic(evento: Event) {
    const { enlace } = (evento as CustomEvent<DetalleClicEnlace>).detail;
    if (enlace.id === 'terminos') {
      // abrir la modal de términos
    } else if (enlace.href) {
      this.router.navigateByUrl(enlace.href);
    }
  }
}
```

## Uso en HTML o WordPress

Los arreglos y objetos se pueden pasar como JSON en el atributo:

```html
<lr-custom-footer
  nombre="Café La Roa"
  grupos='[{"titulo":"Legal","enlaces":[{"texto":"Aviso de privacidad","id":"privacidad"}]}]'
  redes='[{"red":"facebook","url":"https://facebook.com/cafelaroa"}]'
  contacto='{"telefono":"222 123 4567"}'
  metodos-pago='["visa","mercado-pago"]'
></lr-custom-footer>
<script>
  document.querySelector('lr-custom-footer').addEventListener('clic-enlace', (e) => {
    location.href = e.detail.enlace.href;
  });
</script>
```

## Propiedades

| Atributo | Propiedad | Tipo | Por omisión |
| --- | --- | --- | --- |
| `nombre` | `nombre` | `string` | `''` |
| `logo` | `logo` | `string` (URL de la imagen) | `''` |
| `logo-alt` | `logoAlt` | `string` | el `nombre` |
| `logo-href` | `logoHref` | `string` | `'/'` |
| `descripcion` | `descripcion` | `string` | `''` |
| `grupos` | `grupos` | `GrupoFooter[]` | `[]` |
| `redes` | `redes` | `RedFooter[]` | `[]` |
| `contacto` | `contacto` | `ContactoFooter` | `{}` |
| `metodos-pago` | `metodosPago` | `MetodoPago[]` | `[]` |
| `titulo-contacto` | `tituloContacto` | `string` | `'Contacto'` |
| `texto-derechos` | `textoDerechos` | `string` | `'<nombre>. Todos los derechos reservados.'` |

Si no hay imagen de logo se muestra el `nombre` como texto.

```ts
interface GrupoFooter { titulo: string; enlaces: EnlaceFooter[] }
interface EnlaceFooter { texto: string; href?: string; id?: string }
interface RedFooter { red: RedSocial; url: string; etiqueta?: string }
interface ContactoFooter { direccion?: string; telefono?: string; correo?: string; horario?: string }
```

- `RedSocial`: `facebook`, `instagram`, `tiktok`, `whatsapp`, `youtube`, `x`,
  `linkedin`, `pinterest`, `telegram` (íconos de Tabler).
- `MetodoPago`: `visa`, `mastercard`, `amex`, `mercado-pago`.

## Eventos

| Evento | `detail` |
| --- | --- |
| `clic-enlace` | `{ enlace: EnlaceFooter, grupo?: string }`; en el logo, `enlace.id` es `'inicio'` y `grupo` no viene. |

## Slots

| Slot | Uso |
| --- | --- |
| `boletin` | Franja superior (por ejemplo un formulario de novedades). Si está vacío no ocupa espacio. |
| `extra` | Al final de la columna de contacto. |
| `pie` | En la barra inferior, junto al ©. |

## Variables CSS

Además de las de [`@lit-roa/base`](../base/README.md) (`--lr-color-primario`
pinta íconos de contacto y el hover de las redes):

| Variable | Por omisión |
| --- | --- |
| `--lr-footer-fondo` | `#1c1917` |
| `--lr-footer-texto` | `#e7e5e4` |
| `--lr-footer-titulos` | `#ffffff` |
| `--lr-footer-texto-suave` | `#a8a29e` |
| `--lr-footer-borde` | `#3a3431` |
| `--lr-footer-ancho-maximo` | `1160px` |
| `--lr-footer-alto-logo` | `44px` |

## Desarrollo

```bash
npm run dev -w @lit-roa/custom-footer
```
