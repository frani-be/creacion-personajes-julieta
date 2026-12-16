# Creación de Personajes | Universo Julieta

Juego web para crear y vestir tu propio personaje dentro del ecosistema de **Julieta**, personaje creado por la ilustradora **Florencia Olivos**.

## Stack

- **React 18 + TypeScript + Vite**
- **Tailwind CSS v4** (interfaz responsive pensada primero para móvil)
- **Zustand** (estado de capas, colores, deshacer/rehacer, aleatorio y galería en `localStorage`)
- **Exportación PNG en Canvas 2D** (Avatar `1080x1080` e Historia `1080x1920`)

## Desarrollo local

```bash
npm install
npm run dev
```

Otros comandos:

```bash
npm run typecheck
npm run build
npm run preview
```

## Cómo integrar las ilustraciones reales de Florencia Olivos

El proyecto incluye placeholders vectoriales en `src/components/CharacterSvg.tsx` para probar todo el flujo desde el primer día. Para sumar las ilustraciones definitivas:

1. Exporta cada prenda o rasgo en **PNG o SVG con fondo transparente** en un lienzo fijo de **`1080x1080 px`** (todas las capas alineadas sobre el mismo cuerpo base).
2. Guarda los archivos dentro de `public/assets/layers/` (por ejemplo `public/assets/layers/hair/melena-julieta.png`).
3. Registra cada ítem en `src/data/catalog.ts` agregando `assetUrl` (y `backAssetUrl` si el peinado tiene una capa trasera que va detrás del cuerpo):

```ts
{
  id: 'hair-julieta',
  label: 'Melena Julieta',
  category: 'hair',
  assetUrl: '/assets/layers/hair/melena-front.png',
  backAssetUrl: '/assets/layers/hair/melena-back.png',
}
```

### Orden de capas (z-index)

1. `background` (fondo)
2. `hairBack` (pelo trasero)
3. `skin` (cuerpo base, rostro y mejillas)
4. `outfit` (ropa)
5. `eyes` (ojos y cejas)
6. `mouth` (expresión / boca)
7. `hairFront` (chasquilla y pelo delantero)
8. `accessory` (lentes, boinas, aros, pañuelos)
