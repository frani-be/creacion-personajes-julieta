---
description: Regla obligatoria de identidad Git y GitHub para el proyecto creacion-personajes-julieta
alwaysApply: true
---

# Identidad Git obligatoria: solo `frani-be`

Este proyecto es un encargo profesional para la ilustradora **Florencia Olivos** (Universo Julieta) y pertenece exclusivamente a la cuenta **`frani-be`**.

## Reglas estrictas

1. **Nunca usar `fmedina-collab` ni `fmedina@mtt.gob.cl`** en commits, remotos, PRs, documentación, comentarios ni metadatos del repositorio.
2. Todo commit debe quedar firmado con:
   - Nombre: `Francisca Beatriz Medina Concha`
   - Email: `fbmedinaconcha@gmail.com`
3. El repositorio remoto debe apuntar siempre a `github.com/frani-be/creacion-personajes-julieta`.
4. **Verificación obligatoria después de cada commit/push**:
   - Revisar `git log -1 --format="%h %an <%ae> | %cn <%ce>"` para confirmar que no apareció otro correo.
   - Si el wrapper de `git` del entorno inyecta otra identidad, invocar `/usr/bin/git` con `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME` y `GIT_COMMITTER_EMAIL` apuntando a `fbmedinaconcha@gmail.com`.
   - Confirmar en GitHub que `author.login` sea `frani-be`.
