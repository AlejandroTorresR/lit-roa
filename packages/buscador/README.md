# @lit-roa/buscador

Buscador con sugerencias (combobox accesible): flechas, Enter y Esc,
resalta lo escrito, muestra imagen y precio, "sin resultados" y "Ver todos
los resultados".

```bash
npm install @lit-roa/buscador
```

```js
const b = document.querySelector('lr-buscador');
b.addEventListener('buscar-texto', async (e) => {
  b.cargando = true;
  b.sugerencias = await api.sugerencias(e.detail.texto); // [{ texto, id, subtitulo?, imagen?, precio? }]
  b.cargando = false;
});
b.addEventListener('elegir-sugerencia', (e) => router.navigate(['/productos', e.detail.sugerencia.id]));
b.addEventListener('buscar', (e) => router.navigate(['/buscar'], { queryParams: { q: e.detail.texto } }));
```

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `valor` | `string` | `''` |
| `placeholder` | `string` | `'Buscar productos'` |
| `sugerencias` | `Sugerencia[]` | `[]` |
| `cargando` | `boolean` | `false` |
| `espera` | `number` (ms antes de `buscar-texto`) | `250` |
| `minimo` | `number` (letras mínimas) | `2` |
| `ver-todo` | `boolean` | `false` |
| `moneda` | `string` | `'MXN'` |

## Eventos

| Evento | `detail` |
| --- | --- |
| `buscar-texto` | `{ texto }` mientras escribe |
| `buscar` | `{ texto }` con Enter o "Ver todos" |
| `elegir-sugerencia` | `{ sugerencia }` |

Estilos: `--lr-buscador-borde`, `--lr-buscador-radio`, `--lr-buscador-capa`.

## Desarrollo

```bash
npm run dev -w @lit-roa/buscador
```
