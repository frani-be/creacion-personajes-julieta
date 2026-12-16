# 04. Decisiones de arquitectura (ADRs)

Registro de las decisiones técnicas iniciales del repositorio `frani-be/creacion-personajes-julieta`.

## ADR-001: Stack frontend (`React + TypeScript + Vite + Tailwind CSS + Zustand`)

- **Contexto**: Se necesitaba un stack moderno de JavaScript (no JS puro) rápido de iterar, liviano en móvil y fácil de mantener al agregar nuevas colecciones de ilustraciones.
- **Decisión**:
  - **React 18 + Vite**: desarrollo rápido y bundle estático optimizado.
  - **TypeScript (strict)**: contrato tipado para categorías, catálogo de ítems y paletas (`src/types/character.ts`), evitando errores al cargar nuevos assets.
  - **Tailwind CSS v4**: diseño responsive mobile-first con tokens cálidos de papelería (`src/index.css`).
  - **Zustand**: estado global simple con historial `undo/redo`, `randomize` y persistencia de galería en `localStorage` (`src/store/useCharacterStore.ts`).
- **Consecuencia**: Aplicación 100% estática, desplegable gratis en Vercel, Netlify o GitHub Pages sin servidor ni base de datos.

## ADR-002: Composición por capas en SVG + exportación PNG en Canvas 2D

- **Contexto**: El juego debe funcionar tanto hoy (con placeholders vectoriales mockeados) como mañana (con ilustraciones reales PNG/SVG de Florencia Olivos) y permitir exportar imágenes limpias en `1:1` y `9:16`.
- **Decisión**:
  - Un único componente compositor (`src/components/CharacterSvg.tsx`) con `viewBox="0 0 1080 1080"` y 8 capas ordenadas (`background`, `hairBack`, `skin`, `outfit`, `eyes`, `mouth`, `hairFront`, `accessory`).
  - Cada ítem de `src/data/catalog.ts` soporta `assetUrl` y `backAssetUrl`. Si están presentes, el compositor renderiza `<image href={...} />`; si no, renderiza el placeholder SVG.
  - La exportación (`src/utils/exportPng.ts`) serializa el lienzo sobre HTML5 Canvas 2D en `1080x1080` (Avatar) o `1080x1920` (Historia con nombre y crédito).
- **Consecuencia**: Se puede validar toda la interacción y UX desde el primer día con el mockup base y reemplazar capa por capa con el arte de Florencia sin reescribir la UI ni el motor.
- **Nota futura**: Al incorporar archivos PNG externos en `public/assets/layers/`, actualizar `exportPng.ts` para dibujar las capas de imagen directamente en Canvas (o incrustarlas como data URL) y así garantizar máxima compatibilidad de exportación en Safari iOS.

## ADR-003: Identidad y propiedad del repositorio

- **Contexto**: Este proyecto es para la clienta Florencia Olivos y pertenece a la cuenta personal/profesional `frani-be`.
- **Decisión**: El repositorio vive exclusivamente en `frani-be/creacion-personajes-julieta` y todos los commits deben firmarse con `fbmedinaconcha@gmail.com` (`frani-be`), nunca con `fmedina-collab`.
