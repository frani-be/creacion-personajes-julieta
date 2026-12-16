# 02. Interacción óptima y buenas prácticas de UX

Este documento resume las buenas prácticas de usabilidad e interacción para creadores de personajes web (referentes: Picrew, Nekoo, Notion Faces y estudios de interfaces móviles de juegos de vestir), adaptadas al público de Florencia Olivos.

## 1. Principio central: editar siempre sobre el personaje completo

Estudios de UX en aplicaciones de personalización muestran que el error más común es separar el "clóset" de la vista del personaje o usar controles radiales confusos.
- **Regla**: el usuario siempre ve el personaje completo en contexto (con su fondo, pelo y ropa actuales) y cada toque actualiza la capa al instante.

## 2. Anatomía óptima de pantalla

### En móvil (prioridad 1: tráfico desde Instagram y QR en agendas)
1. **Cabecera compacta**: título pequeño y botones utilitarios rápidos (Deshacer, Rehacer, Sorpréndeme).
2. **Lienzo fijo arriba (40% a 45% de la altura)**: el personaje siempre visible mientras se exploran prendas abajo. Opción de toque sobre el lienzo para ver en modo limpio (sin distracciones).
3. **Barra de categorías horizontal deslizable**: píldoras claras con 6 a 7 categorías en primer nivel (Pelo, Ojos, Expresión, Piel, Ropa, Accesorios, Fondo).
4. **Paleta contextual (divulgación progresiva)**: aparece únicamente cuando la categoría activa admite cambio de color.
5. **Grilla visual de 3 columnas en la zona del pulgar**: miniaturas que muestran cómo luce cada ítem, mucho más escaneables que listas de texto o carruseles de un solo ítem.
6. **CTA final claro**: botón destacado "Listo / Descargar" que abre el resumen compartible (Avatar `1:1` e Historia `9:16`).

### En escritorio
- Layout en **2 columnas**: lienzo + controles de acción/exportación a la izquierda (`~440px` fijo o sticky) y selector de categorías + paleta + grilla amplia a la derecha.

## 3. Flujo de interacción en 3 pasos (sin fricción)

1. **Entrar y conectar (0 segundos de barrera)**
   - Sin login, sin tutorial largo ni pantalla en blanco.
   - Al entrar, ya aparece un personaje pre-armado encantador (o 3 a 4 presets rápidos de "Looks del día" en un toque) para eliminar la parálisis de página en blanco (Ley de Hick).
2. **Explorar y personalizar**
   - Cambio instantáneo de capas con micro-transición suave (sin saltos ni recargas).
   - **Deshacer / Rehacer** siempre a mano para experimentar sin miedo.
   - **"Sorpréndeme" (aleatorio)** para descubrir combinaciones divertidas en un toque.
3. **Nombrar, guardar y compartir**
   - Poner nombre al personaje (y opcionalmente elegir un *mood* o frase del día).
   - Guardar en **"Mi álbum"** (`localStorage`) para coleccionar varios personajes.
   - Descargar en **Avatar PNG (`1080x1080`)** o **Historia Instagram (`1080x1920`)**.

## 4. Detalles críticos de usabilidad móvil

- **Navegador interno de Instagram (WebView iOS/Android)**: muchos usuarios abrirán el link desde la bio o una historia de Florencia. En algunos WebViews el atributo `<a download>` puede comportarse distinto; como mejora recomendada en la fase de pulido, mostrar también una vista previa del PNG generado con el aviso "Mantén presionada la imagen para guardarla en Fotos" junto al botón de descarga directa y `navigator.share` (Web Share API) cuando esté disponible.
- **Objetivos táctiles**: mínimo `40x40 px` en swatches de color, botones de icono y pestañas.
- **Rendimiento de imágenes**: precargar en segundo plano las miniaturas de la categoría activa y usar PNGs optimizados (`<150 KB`) o WebP/SVG para que funcione fluido incluso con datos móviles.
- **Accesibilidad**: `aria-label` en botones de icono, `role="tablist"` / `aria-selected` en categorías, foco visible y contraste AA sobre fondo papel.
