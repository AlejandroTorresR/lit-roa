# @lit-roa/fecha-horario

Selector de fecha y horario para reservar un servicio o un evento:
calendario del mes con los días que tienen lugar y, al elegir un día, sus
horarios agrupados en mañana, tarde y noche. Cuando hay espacio (620 px o
más) el calendario y los horarios van lado a lado.

```bash
npm install @lit-roa/fecha-horario
```

```html
<lr-fecha-horario zona-horaria="America/Mexico_City" duracion="60"></lr-fecha-horario>
<script type="module">
  const agenda = document.querySelector('lr-fecha-horario');
  agenda.horarios = servicio.availableSlots; // inicios en ISO, de la API

  agenda.addEventListener('cambio-mes', async (e) => {
    agenda.cargando = true;
    const s = await api.getService(slug, { from: e.detail.desde, to: e.detail.hasta });
    agenda.horarios = s.availableSlots ?? [];
    agenda.cargando = false;
  });
  agenda.addEventListener('elegir-horario', (e) => apartar(e.detail.inicio));
</script>
```

Los días y horas se muestran en `zona-horaria` (la de la tienda), no en la
del navegador; si son distintas, lo aclara debajo de los horarios.

| Atributo | Tipo | Por omisión |
| --- | --- | --- |
| `horarios` | `string[]` (inicios en ISO; JSON) | `[]` |
| `valor` | `string` (horario elegido) | `''` |
| `zona-horaria` | `string` (IANA) | la del navegador |
| `duracion` | `number` (minutos; muestra la hora de fin) | — |
| `mes` | `string` ("2026-11") | el del horario elegido, del primero o el actual |
| `cargando` | `boolean` | `false` |
| `semana-lunes` | `boolean` | `false` (empieza en domingo) |
| `meses-adelante` | `number` | `6` |
| `texto-sin-horarios` · `texto-elige-dia` | `string` | — |

## Eventos

| Evento | `detail` |
| --- | --- |
| `cambio-mes` | `{ mes, desde, hasta }`: pide los horarios de ese rango |
| `cambio-dia` | `{ fecha }` ("2026-11-04") |
| `elegir-horario` | `{ inicio, fecha }` |

Estilos: usa `--lr-color-primario` y `--lr-radio`; `::part(contenedor)`.

## Desarrollo

```bash
npm run dev -w @lit-roa/fecha-horario
```
