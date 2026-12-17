---
description: Principios de UX móvil, narrativa editorial y gamificación cozy del Universo Julieta
alwaysApply: true
---

# Reglas de UX, Narrativa y Gamificación (Universo Julieta)

## 1. Estética y narrativa editorial

- El juego debe sentirse como **una página ilustrada de las agendas y diarios de Florencia Olivos**, no como un formulario técnico ni un configurador frío.
- Identidad visual **rojo y negro** basada en la Julieta real de Florencia Olivos (ver `docs/05-identidad-visual-julieta.md`): Rojo Julieta `#e3173a` para acciones y marca, negro tinta `#1d1a1a` para trazos y sombras tipo sticker, papel cuadriculado de agenda y rosa rubor en detalles. Tipografías: `Caveat Brush` (logotipo provisorio), `Playfair Display` (títulos), `Patrick Hand` (anotaciones) y `DM Sans` (controles).
- El copy combina la estética cozy e ilustrada del Universo Julieta con una voz editorial de moda chilena en español chic (referente: **Cranberry Chic Magazine**): usar español elegante y cercano, incorporando solo términos de moda ya naturalizados como `Tops`, `Bottoms`, `Look` y `Mood`, sin recargar de inglés.
- En escenas grupales y fotos finales, **Julieta lleva siempre pelo negro** como rasgo reconocible del personaje.
- La personaje que se viste es la usuaria (su propia versión), nunca Julieta: Julieta aparece como anfitriona y en las fotos finales.
- **Nunca usar guion largo (`—`)** en ningún texto de interfaz, documentación ni copy del proyecto; usar comas, puntos o dos puntos.

## 2. Ergonomía y usabilidad (mobile-first)

- **El personaje siempre visible**: en móvil, el lienzo permanece fijo en el 40% a 45% superior mientras las categorías y la grilla scrollean en la zona del pulgar (parte inferior). En escritorio, lienzo a la izquierda y panel de capas a la derecha.
- **Sin barreras de entrada**: no exigir registro ni login para jugar, guardar en el navegador ni descargar el PNG.
- **Divulgación progresiva**: mostrar la paleta de colores solo cuando la categoría activa soporta cambio de color; no sobrecargar la pantalla con todos los controles a la vez.
- **Retroalimentación inmediata**: cada toque cambia la capa al instante sobre el personaje completo (nunca editar prendas aisladas fuera del cuerpo).
- **Accesibilidad básica**: objetivos táctiles mínimos de `40x40 px`, contraste legible, `aria-label` en botones de icono y soporte de navegación por teclado.

## 3. Gamificación cozy (sin patrones oscuros)

- Priorizar la **motivación intrínseca y la expresión personal**: presets narrativos ("Looks del día"), botón "Sorpréndeme", álbum local de personajes y descarga lista para Instagram Stories (`9:16`) y avatar (`1:1`).
- Evitar barras de XP ruidosas, temporizadores de urgencia, bloqueos agresivos o mecánicas competitivas que rompan la calma del universo de agendas y diarios.
- Si se incorporan desbloqueables (por ejemplo, packs de temporada o accesorios vía QR impreso en una agenda física), deben sentirse como un regalo o sticker coleccionable.
