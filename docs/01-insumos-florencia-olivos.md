# 01. Insumos para pedir a Florencia Olivos

Este documento define exactamente qué pedirle a Florencia para pasar del prototipo mockeado a las ilustraciones reales del Universo Julieta con el menor retrabajo posible.

## 1. Regla de oro técnica (para que todo calce perfecto)

Todas las ilustraciones deben exportarse sobre el **mismo lienzo maestro**:
- **Tamaño**: `1080 x 1080 px` (cuadrado, 72 o 144 dpi; si dibuja en Procreate o Illustrator, mantener exactamente el mismo artboard para todas las capas).
- **Formato**: **PNG con fondo transparente** (ideal si tiene texturas de lápiz, acuarela o pincel orgánico) o **SVG** (ideal si es trazo vectorial limpio).
- **Pose consistente (cuerpo completo)**: dibujar una silueta base de **cuerpo completo** (cabeza, cuello, torso, brazos y piernas) fija en el centro del lienzo, y dibujar cada prenda (arriba, abajo, vestidos, calzado), peinado, expresión y accesorio encima de esa misma silueta. Al exportar cada capa por separado, ocultar la silueta base.
- **Peinados largos**: exportar en dos capas separadas cuando el pelo pasa por detrás de los hombros y por delante de la frente: `pelo-nombre-back.png` y `pelo-nombre-front.png`.

## Prendas recoloreables

Entregar cada prenda como dos capas separadas sobre el mismo lienzo de `1080 x 1080 px`: base (color principal) y detalle (estampado, cuello, botones o suela). Usar color plano o escala de grises para que la app pueda teñir ambas capas.

## 2. Lista de insumos recomendados para el MVP (primera versión publicable)

Con este volumen ya se generan miles de combinaciones reales sin abrumar a Florencia en la primera entrega:

| Categoría | Cantidad MVP | Notas prácticas |
| --- | --- | --- |
| **Cuerpo completo base / tonos de piel** | 4 a 6 tonos | Misma silueta base de cuerpo completo (cabeza, torso, brazos y piernas en pose neutra) en distintos tonos de piel. Opcional: mejillas (rubor, pecas). |
| **Parte superior (Arriba)** | 6 a 8 prendas | Chalecos, poleras rayadas, blusas, cardigans, polerones o chaquetas livianas (foco principal). |
| **Parte inferior / Vestidos (Abajo)** | 6 a 8 prendas | Pantalones rectos, jeans anchos, faldas, vestidos con tirantes o jardineras que calcen sobre la silueta base. |
| **Calzado** | 4 a 6 pares | Mary Janes con calcetines, zapatillas, botines, mocasines. |
| **Accesorios** | 6 a 10 | Cartera tote, lentes, boina, bufanda, aros, pinches, taza de café/té, libreta de agenda, flor en el pelo. |
| **Peinados** | 6 a 8 estilos | Corto, bob, largo liso, ondulado, rizos, tomates, trenzas, cola. Cada estilo en 3 a 5 colores (o línea + relleno separado). |
| **Ojos y cejas** | 5 a 6 | Clásicos de Julieta, sonrientes, guiño, soñadores, curiosos. |
| **Bocas / expresiones** | 5 a 6 | Sonrisa dulce, risa abierta, tranquila, pícara, pensativa. |
| **Fondos / escenarios** | 4 a 6 | Escritorio agenda, cafetería, parque, atardecer, ventana lluvia. |
| **Identidad visual** | 1 kit | Paleta de colores oficial (hex), tipografía (o permiso para usar similar de Google Fonts), logo/firma de Florencia y `@usuario` para la marca de agua de la tarjeta `9:16`. |

## 3. Estrategia de color: dos caminos posibles

Definir esto con Florencia desde el inicio ahorra mucho tiempo:

1. **Camino A: Variantes pre-coloreadas por Florencia (recomendado si usa texturas de acuarela o lápiz)**
   - Florencia exporta cada prenda o peinado en 3 a 5 colores curados por ella.
   - Ventaja: conserva 100% la textura artesanal y la armonía cromática original de sus agendas.
2. **Camino B: Trazo (`lineart`) + relleno (`fill`) separados en SVG**
   - El relleno se tiñe dinámicamente desde una paleta curada en el código.
   - Ventaja: menos archivos por exportar y más colores disponibles, ideal si ilustra en vector limpio.

## 4. Insumos opcionales para Fase 2 y Escenas con Julieta (sin bloquear el lanzamiento)

- **Julieta y amigos del ecosistema**: 1 ilustración oficial de Julieta (fondo transparente) y 2 a 3 amigos secundarios para las plantillas **Selfie con Julieta**, **Foto de amigos** y **Tarde con Julieta**.
- **Escenarios ilustrados (`1080x1080 px`)**: cafetería, parque/picnic, escritorio de agenda, atardecer, ventana con lluvia.
- **Mascotas / acompañantes** en una esquina (gato, perro, plantita, pajarito).
- **Stickers flotantes** de sus agendas (estrellas, corazones, tazas, lunas) para decorar la tarjeta descargable o la postal imprimible (`4:5`).
- **Frases cortas / moods de Julieta** (8 a 12 frases tipo "Modo café y agenda", "Día de calma", "Creando bonito") para elegir en la tarjeta final.

## 5. Mensaje breve sugerido para enviarle a Florencia

> Hola Florencia. Ya armamos la base interactiva del juego para crear personajes del Universo Julieta. Para sumar tus ilustraciones reales y que todas calcen perfecto entre sí, necesitamos armar un primer set MVP sobre un mismo lienzo cuadrado de `1080x1080 px` con fondo transparente (PNG o SVG):
> - 1 silueta base (cabeza, cuello y hombros) en 4 a 6 tonos de piel
> - 5 a 6 ojos y 5 a 6 expresiones/bocas
> - 6 a 8 peinados (separando capa trasera y delantera si el pelo va detrás de los hombros)
> - 6 a 8 prendas de ropa y 6 a 10 accesorios icónicos de tu universo (lentes, boina, taza, flores, elementos de agenda)
> - 4 a 6 fondos tipo página de diario/agenda
> - Tu paleta de colores oficial, tipografía preferida y firma/`@` para el pie de la imagen descargable.
> Podemos partir probando con 1 o 2 pruebas de cada categoría para validar cómo se ve en vivo antes de dibujar el set completo.
