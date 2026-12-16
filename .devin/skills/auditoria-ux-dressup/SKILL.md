---
name: auditoria-ux-dressup
description: Checklist de auditoría de usabilidad móvil, rendimiento, accesibilidad y narrativa cozy para validar cambios de interfaz en el creador de personajes.
---

# Skill: Auditoría UX y Usabilidad (Dress-Up Game)

Ejecuta esta revisión después de modificar la interfaz, la navegación de categorías, los presets o el flujo de exportación.

## Checklist de verificación

1. **Ergonomía móvil (viewport `375x667` y `390x844`)**
   - El personaje completo se ve sin necesidad de hacer scroll vertical al entrar.
   - Las pestañas de categoría se deslizan suavemente sin romper el layout horizontal.
   - Los botones táctiles (colores, ítems, deshacer, aleatorio, descargar) miden al menos `40x40 px` y tienen separación suficiente para evitar toques accidentales.

2. **Claridad y carga cognitiva**
   - No hay más de 6 a 8 categorías visibles en primer nivel.
   - La paleta de colores aparece solo cuando aplica a la categoría activa.
   - El estado seleccionado (categoría activa, color activo, ítem activo) tiene contraste y borde claros.

3. **Narrativa y tono**
   - El copy está en español natural, cálido y consistente con el universo de agendas y diarios de Julieta.
   - Cero guiones largos (`—`) en textos visibles.
   - La tarjeta exportada en formato Historia (`9:16`) luce equilibrada, con el nombre del personaje legible y el crédito de Florencia Olivos.

4. **Rendimiento y resiliencia**
   - Cambio de capas instantáneo (sin parpadeos blancos ni recargas innecesarias).
   - La galería en `localStorage` guarda, recarga y elimina personajes sin errores incluso al refrescar la página.
   - `npm run typecheck && npm run build` pasan sin advertencias ni errores.
