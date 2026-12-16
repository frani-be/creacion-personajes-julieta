# Workflow: Lanzamiento de nueva colección o campaña (Agendas / Temporadas)

Usa este flujo para publicar packs temáticos (por ejemplo: lanzamiento Agenda 2027, edición invierno, pack botánico o acceso por QR físico).

## Paso 1: Definir el pack narrativo
- Elegir nombre de la colección, 2 a 3 presets ("Looks del día") y los ítems nuevos (3 a 6 accesorios/prendas + 1 a 2 fondos temáticos).
- Si la campaña usa QR impreso en una agenda o diario, definir el parámetro de URL (por ejemplo `?pack=agenda2027`) y el mensaje de bienvenida tipo sticker.

## Paso 2: Integrar assets y copy
- Seguir `.devin/skills/integrar-capas-ilustradas/SKILL.md`.
- Revisar que el copy de portada y de la tarjeta `9:16` refleje la campaña sin perder el tono cálido de Julieta.

## Paso 3: QA y build de producción
- Ejecutar `npm run typecheck && npm run build`.
- Ejecutar la auditoría de `.devin/skills/auditoria-ux-dressup/SKILL.md` en móvil (simulando entrada desde el navegador interno de Instagram).
- Verificar que la descarga de PNG funcione bien en Safari iOS y Chrome Android (o incluir vista de imagen mantenible para "Guardar en Fotos").

## Paso 4: Publicación
- Verificar autoría Git como `frani-be` (`fbmedinaconcha@gmail.com`).
- Subir cambios y validar el deploy estático en producción (Vercel / Netlify / GitHub Pages).
