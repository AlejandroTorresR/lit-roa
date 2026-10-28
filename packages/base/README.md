# @lit-roa/base

Tokens de diseño, estilos y utilidades que comparten todos los componentes.
Normalmente no se instala directo: llega como dependencia de cada componente.

## Personalizar el diseño en un sitio

Define las variables en el CSS global del sitio:

```css
:root {
  --lr-color-primario: #0f766e;
  --lr-color-sobre-primario: #ffffff;
  --lr-radio: 0.25rem;
  --lr-fuente: 'Inter', sans-serif;
}
```

| Variable | Uso |
| --- | --- |
| `--lr-color-primario` | Botones y acentos |
| `--lr-color-sobre-primario` | Texto sobre el color primario |
| `--lr-color-texto` | Texto principal |
| `--lr-color-texto-suave` | Texto secundario |
| `--lr-color-fondo` | Fondo de tarjetas |
| `--lr-color-borde` | Bordes |
| `--lr-radio` | Redondeo de esquinas |
| `--lr-espacio` | Espaciado base |
| `--lr-fuente` | Tipografía |
| `--lr-sombra` | Sombra de tarjetas |
