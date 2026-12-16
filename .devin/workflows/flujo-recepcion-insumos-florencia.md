# Workflow: Recepción e integración de insumos de Florencia Olivos

Usa este flujo cuando Florencia envíe la primera tanda de ilustraciones o un nuevo pack de accesorios/ropa.

## Paso 1: Revisión contra la plantilla técnica
- Contrastar los archivos recibidos con `docs/01-insumos-florencia-olivos.md`:
  - Tamaño `1080x1080 px` y fondo transparente.
  - Alineación sobre la silueta base de Julieta.
  - Separación `back` / `front` en peinados largos.
  - Paleta de colores oficial y tipografía (si aplica).

## Paso 2: Feedback rápido a la ilustradora (si falta ajuste)
- Si alguna capa está corrida, recortada o trae fondo blanco, listar el nombre exacto del archivo y el ajuste puntual para que Florencia lo reexporte sin rehacer trabajo.

## Paso 3: Integración en el repositorio
- Aplicar la skill `.devin/skills/integrar-capas-ilustradas/SKILL.md`.
- Actualizar presets iniciales ("Looks del día") en `src/data/catalog.ts` usando las nuevas capas reales.

## Paso 4: Validación visual y funcional
- Aplicar la skill `.devin/skills/auditoria-ux-dressup/SKILL.md` en móvil y escritorio.
- Probar exportación PNG (`1:1` y `9:16`) con varias combinaciones.

## Paso 5: Entrega
- Commitear en una rama o `main` siempre como **`frani-be` (`fbmedinaconcha@gmail.com`)**.
- Compartir vista previa interactiva con Francisca y Florencia para aprobación visual.
