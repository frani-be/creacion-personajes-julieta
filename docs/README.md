# Documentación del proyecto: Creación de Personajes (Universo Julieta)

Esta carpeta centraliza las decisiones de producto, diseño UX, narrativa, gamificación y arquitectura para el juego de vestir personajes de **Florencia Olivos** (Universo Julieta).

## Índice

1. **[01 - Insumos para pedir a Florencia Olivos](./01-insumos-florencia-olivos.md)**
   Especificación técnica de archivos (`1080x1080 px`), lista priorizada de capas para el MVP, opciones para manejo de colores y un resumen listo para enviarle a la ilustradora.
2. **[02 - Interacción óptima y buenas prácticas de UX](./02-interaccion-y-ux-optima.md)**
   Patrones de usabilidad móvil para juegos de vestir (lienzo siempre visible, zona del pulgar, divulgación progresiva, presets iniciales, accesibilidad y consideraciones para el navegador interno de Instagram).
3. **[03 - Narrativa editorial y gamificación cozy](./03-narrativa-y-gamificacion.md)**
   Cómo trasladar el espíritu de las agendas y diarios de Julieta a la experiencia digital: ficha tipo página de diario, looks del día, álbum personal y puente físico-digital con QR en agendas.
4. **[04 - Decisiones de arquitectura (ADRs)](./04-decisiones-arquitectura.md)**
   Justificación del stack (`React + TypeScript + Vite + Tailwind + Zustand`), estrategia de composición por capas y transición sin fricción desde el mockup base a las ilustraciones finales.
5. **[05 - Identidad visual rojo y negro](./05-identidad-visual-julieta.md)**
   Tokens, tipografías y elementos de marca del refresh inspirado en la Julieta real (tapa de agenda, papel cuadriculado, stickers y exportaciones).

## Configuración para Devin

Las reglas operativas, skills reutilizables y workflows de trabajo viven en `.devin/`:
- `.devin/rules/`: identidad Git (`frani-be`), principios UX/narrativa y convenciones técnicas.
- `.devin/skills/`: procedimientos paso a paso para integrar nuevas capas ilustradas y auditar UX.
- `.devin/workflows/`: flujos para recepción de insumos y lanzamiento de colecciones/temporadas.
