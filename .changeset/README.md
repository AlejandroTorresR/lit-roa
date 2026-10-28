# Changesets

Cada archivo `.md` de esta carpeta describe un cambio pendiente de publicar:
qué paquetes cambian y si es `patch`, `minor` o `major`.

Créalo con `npm run cambio` antes de abrir tu PR. Al hacer merge a `main`,
GitHub Actions abre (o actualiza) un PR "Publicar versiones"; al hacer merge
de ese PR se publican en npm solo los paquetes que cambiaron.
