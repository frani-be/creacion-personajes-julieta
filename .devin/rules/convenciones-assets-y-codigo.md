---
description: Convenciones técnicas para capas ilustradas, catálogo de ítems y código TypeScript/React
alwaysApply: true
---

# Convenciones de Assets y Código

## Especificación de capas ilustradas

- Todas las ilustraciones definitivas se guardan en `public/assets/layers/<categoria>/` con nombres en `kebab-case` sin tildes ni espacios (ejemplo: `hair-melena-julieta-front.png`).
- **Lienzo único obligatorio**: `1080x1080 px` (cuadrado, fondo transparente, PNG optimizado o SVG limpio) alineado sobre la misma silueta base para que cualquier combinación calce sin ajustes manuales.
- Orden fijo de apilamiento (`z-index`) de atrás hacia adelante:
  1. `background`
  2. `hairBack` (opcional, para pelos largos detrás de hombros/cuello)
  3. `skin` (cuerpo base, rostro, orejas, rubor/pecas)
  4. `outfit`
  5. `eyes`
  6. `mouth`
  7. `hairFront`
  8. `accessory`

## Código

- Stack oficial: **React + TypeScript (strict) + Vite + Tailwind CSS v4 + Zustand**.
- Todo nuevo ítem se declara en `src/data/catalog.ts` con tipos estrictos de `src/types/character.ts`.
- Antes de commitear, ejecutar siempre `npm run typecheck && npm run build`.
- Mantener la exportación PNG 100% client-side en Canvas 2D (`src/utils/exportPng.ts`), sin dependencias de backend.
