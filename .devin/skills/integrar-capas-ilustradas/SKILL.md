---
name: integrar-capas-ilustradas
description: Procedimiento paso a paso para recibir, validar, optimizar e integrar nuevas ilustraciones PNG/SVG de Florencia Olivos al catálogo del creador de personajes.
---

# Skill: Integrar capas ilustradas de Florencia Olivos

Usa este procedimiento cada vez que lleguen nuevos archivos de arte (PNG o SVG) para el creador de personajes del Universo Julieta.

## Pasos

1. **Auditar los archivos recibidos**
   - Verificar que todas las capas tengan exactamente `1080x1080 px` (o proporción 1:1 escalable si es SVG) y fondo transparente.
   - Comprobar que el cuerpo base, el rostro, los peinados, la ropa y los accesorios estén alineados en el mismo encuadre.
   - Si algún peinado largo pasa por detrás del cuerpo y por delante del rostro, confirmar que venga separado en dos archivos: `*-back.png` y `*-front.png`.

2. **Normalizar nombres y ubicación**
   - Renombrar en `kebab-case` ASCII (sin espacios, sin mayúsculas, sin tildes):
     - `public/assets/layers/background/`
     - `public/assets/layers/skin/`
     - `public/assets/layers/hair/`
     - `public/assets/layers/eyes/`
     - `public/assets/layers/mouth/`
     - `public/assets/layers/outfit/`
     - `public/assets/layers/accessory/`
   - Verificar peso: idealmente menor a `150 KB` por PNG (optimizar sin pérdida visual si supera `250 KB`).

3. **Registrar en el catálogo (`src/data/catalog.ts`)**
   - Agregar cada ítem con `id` único, `label` amigable en español, `category`, `assetUrl` (y `backAssetUrl` si corresponde).
   - Si el ítem viene pre-coloreado por Florencia (en vez de coloreable por código), definir si la categoría muestra variantes de archivo o paleta de color.

4. **Verificar renderizado y exportación**
   - Ejecutar `npm run typecheck && npm run build`.
   - Probar en el navegador las combinaciones límite (pelo largo + boina + lentes + cuello alto) para descartar recortes o superposiciones indeseadas.
   - Probar la descarga de **Avatar PNG (1:1)** e **Historia (9:16)** confirmando que las imágenes externas se dibujen correctamente en el Canvas sin error de CORS.

5. **Commit limpio con identidad `frani-be`**
   - Commitear y verificar que el autor sea `frani-be` (`fbmedinaconcha@gmail.com`).
