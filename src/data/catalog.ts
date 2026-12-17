import type {
  CatalogItem,
  CharacterSelection,
  ColorOption,
  LayerCategory,
  LookPreset,
} from '../types/character';

export const CATEGORY_META: { id: LayerCategory; label: string }[] = [
  { id: 'top', label: 'Tops' },
  { id: 'bottom', label: 'Bottoms' },
  { id: 'shoes', label: 'Zapatos' },
  { id: 'accessory', label: 'Accesorios' },
  { id: 'hair', label: 'Pelo' },
  { id: 'eyes', label: 'Mirada' },
  { id: 'mouth', label: 'Expresión' },
  { id: 'skin', label: 'Piel' },
  { id: 'background', label: 'Fondo' },
];

/** Rojo y negro: la firma visual de Julieta (agendas 2024 en adelante) */
export const JULIETA_RED = '#e3173a';
export const JULIETA_INK = '#1d1a1a';

export const SKIN_PALETTE: ColorOption[] = [
  { id: 'porcelana', label: 'Porcelana', hex: '#fdf3ee' },
  { id: 'durazno', label: 'Durazno', hex: '#f8dcc8' },
  { id: 'trigo', label: 'Trigo', hex: '#e9bb98' },
  { id: 'canela', label: 'Canela', hex: '#c98f69' },
  { id: 'cacao', label: 'Cacao', hex: '#956246' },
  { id: 'espresso', label: 'Espresso', hex: '#69432f' },
];

export const HAIR_PALETTE: ColorOption[] = [
  { id: 'tinta', label: 'Negro tinta', hex: '#1d1a1a' },
  { id: 'castano', label: 'Castaño', hex: '#5f4030' },
  { id: 'avellana', label: 'Avellana', hex: '#8b5e3c' },
  { id: 'rojo-ale', label: 'Rojo intenso', hex: '#e3173a' },
  { id: 'miel', label: 'Rubio miel', hex: '#d8a657' },
  { id: 'rosa', label: 'Rosa chicle', hex: '#f08aa4' },
  { id: 'lavanda', label: 'Lavanda', hex: '#9b8cc4' },
];

export const TOP_PALETTE: ColorOption[] = [
  { id: 'rojo-julieta', label: 'Rojo Julieta', hex: '#e3173a' },
  { id: 'blanco-papel', label: 'Blanco papel', hex: '#fbf8f4' },
  { id: 'negro-tinta', label: 'Negro tinta', hex: '#25201f' },
  { id: 'rosa-chicle', label: 'Rosa chicle', hex: '#f39bb0' },
  { id: 'cielo', label: 'Azul cerezo', hex: '#8fb3dc' },
  { id: 'mostaza', label: 'Mostaza', hex: '#e2b14d' },
  { id: 'salvia', label: 'Salvia', hex: '#88a487' },
];

export const BOTTOM_PALETTE: ColorOption[] = [
  { id: 'negro-tinta', label: 'Negro tinta', hex: '#25201f' },
  { id: 'denim', label: 'Denim', hex: '#4f6f99' },
  { id: 'rojo-cereza', label: 'Rojo cereza', hex: '#c8102e' },
  { id: 'gris-lapiz', label: 'Gris lápiz', hex: '#8f8c8a' },
  { id: 'arena', label: 'Arena', hex: '#d9c5a9' },
  { id: 'burdeo', label: 'Burdeo', hex: '#7d2335' },
];

export const SHOES_PALETTE: ColorOption[] = [
  { id: 'rojo-bota', label: 'Rojo bota', hex: '#b81d2e' },
  { id: 'charol', label: 'Negro charol', hex: '#1f1b1b' },
  { id: 'blanco', label: 'Blanco', hex: '#f7f4ef' },
  { id: 'burdeo', label: 'Burdeo', hex: '#6e1f2a' },
  { id: 'cuero', label: 'Cuero miel', hex: '#a4643f' },
];

export const BACKGROUND_PALETTE: ColorOption[] = [
  { id: 'papel', label: 'Papel de agenda', hex: '#fffaf5' },
  { id: 'rojo-julieta', label: 'Rojo Julieta', hex: '#e3173a' },
  { id: 'rosa', label: 'Rosa magnolio', hex: '#fbe0e4' },
  { id: 'cerezo', label: 'Cielo cerezo', hex: '#d9e7f6' },
  { id: 'noche', label: 'Noche de balcón', hex: '#263566' },
  { id: 'menta', label: 'Menta té', hex: '#e2efe4' },
];

export const ACCESSORY_PALETTE: ColorOption[] = [
  { id: 'rojo-julieta', label: 'Rojo Julieta', hex: '#e3173a' },
  { id: 'negro-tinta', label: 'Negro tinta', hex: '#25201f' },
  { id: 'rosa', label: 'Rosa chicle', hex: '#f39bb0' },
  { id: 'dorado', label: 'Dorado', hex: '#d39f42' },
  { id: 'blanco', label: 'Blanco', hex: '#fbf8f4' },
];

export const DETAIL_PALETTE: ColorOption[] = [
  { id: 'blanco-papel', label: 'Blanco papel', hex: '#fbf8f4' },
  { id: 'rojo-julieta', label: 'Rojo Julieta', hex: '#e3173a' },
  { id: 'negro-tinta', label: 'Negro tinta', hex: '#25201f' },
  { id: 'rosa-chicle', label: 'Rosa chicle', hex: '#f39bb0' },
  { id: 'azul-cerezo', label: 'Azul cerezo', hex: '#8fb3dc' },
  { id: 'mostaza', label: 'Mostaza', hex: '#e2b14d' },
  { id: 'salvia', label: 'Salvia', hex: '#88a487' },
  { id: 'dorado', label: 'Dorado', hex: '#d39f42' },
];

export const LIPS_PALETTE: ColorOption[] = [
  { id: 'cereza', label: 'Cereza', hex: '#e3173a' },
  { id: 'rosa-nude', label: 'Rosa nude', hex: '#d98a8f' },
  { id: 'frambuesa', label: 'Frambuesa', hex: '#b8235a' },
  { id: 'coral', label: 'Coral', hex: '#ef7a5f' },
  { id: 'burdeo', label: 'Burdeo', hex: '#7d2335' },
  { id: 'natural', label: 'Natural', hex: '#c98579' },
];

export const DEFAULT_DETAIL_COLORS = {
  topDetail: '#fbf8f4',
  bottomDetail: '#fbf8f4',
  shoesDetail: '#fbf8f4',
  accessoryDetail: '#fbf8f4',
  lips: '#e3173a',
};

export const CATALOG_ITEMS: CatalogItem[] = [
  // Tops
  { id: 'top-hearts', category: 'top', label: 'Camisa de corazones' },
  { id: 'top-stripes', category: 'top', label: 'Polera marinera' },
  { id: 'top-sweater', category: 'top', label: 'Chaleco cuello alto' },
  { id: 'top-cardigan', category: 'top', label: 'Cardigan con botones' },
  { id: 'top-blouse', category: 'top', label: 'Blusa cuello bobo' },
  { id: 'top-hoodie', category: 'top', label: 'Polerón relajado' },

  // Bottoms
  { id: 'bottom-skirt', category: 'bottom', label: 'Falda tableada' },
  { id: 'bottom-pants', category: 'bottom', label: 'Pantalón sastrero' },
  { id: 'bottom-wide', category: 'bottom', label: 'Jeans anchos' },
  { id: 'bottom-dress', category: 'bottom', label: 'Vestido con tirantes' },
  { id: 'bottom-overall', category: 'bottom', label: 'Jardinera' },

  // Zapatos
  { id: 'shoes-boots', category: 'shoes', label: 'Botines de cordón' },
  { id: 'shoes-maryjane', category: 'shoes', label: 'Mary Janes' },
  { id: 'shoes-sneakers', category: 'shoes', label: 'Zapatillas urbanas' },
  { id: 'shoes-loafers', category: 'shoes', label: 'Mocasines clásicos' },

  // Accesorios
  { id: 'acc-none', category: 'accessory', label: 'Sin extra' },
  { id: 'acc-bow', category: 'accessory', label: 'Moño en el pelo' },
  { id: 'acc-tote', category: 'accessory', label: 'Tote ilustrada' },
  { id: 'acc-glasses', category: 'accessory', label: 'Lentes redondos' },
  { id: 'acc-beret', category: 'accessory', label: 'Boina parisina' },
  { id: 'acc-scarf', category: 'accessory', label: 'Bufanda tejida' },
  { id: 'acc-flower', category: 'accessory', label: 'Flor de magnolio' },

  // Pelo
  { id: 'hair-bob', category: 'hair', label: 'Melena con flequillo' },
  { id: 'hair-long', category: 'hair', label: 'Largo con capas' },
  { id: 'hair-buns', category: 'hair', label: 'Dos tomates' },
  { id: 'hair-curly', category: 'hair', label: 'Rizos con volumen' },
  { id: 'hair-short', category: 'hair', label: 'Corto despeinado' },

  // Mirada
  { id: 'eyes-classic', category: 'eyes', label: 'Mirada dulce' },
  { id: 'eyes-happy', category: 'eyes', label: 'Ojos sonriendo' },
  { id: 'eyes-wink', category: 'eyes', label: 'Guiño cómplice' },
  { id: 'eyes-sparkle', category: 'eyes', label: 'Mirada brillante' },

  // Expresión
  { id: 'mouth-cherry', category: 'mouth', label: 'Labios cereza' },
  { id: 'mouth-smile', category: 'mouth', label: 'Sonrisa sutil' },
  { id: 'mouth-laugh', category: 'mouth', label: 'Risa espontánea' },
  { id: 'mouth-cat', category: 'mouth', label: 'Gesto dulce' },
  { id: 'mouth-calm', category: 'mouth', label: 'Serena' },

  // Piel
  { id: 'skin-freckles', category: 'skin', label: 'Pecas' },
  { id: 'skin-soft', category: 'skin', label: 'Rubor natural' },
  { id: 'skin-hearts', category: 'skin', label: 'Corazoncito' },

  // Fondo
  { id: 'bg-grid', category: 'background', label: 'Cuaderno cuadriculado' },
  { id: 'bg-stars', category: 'background', label: 'Estrellitas rojas' },
  { id: 'bg-dots', category: 'background', label: 'Lunares' },
  { id: 'bg-sun', category: 'background', label: 'Halo de luz' },
];

export const MOOD_PHRASES: string[] = [
  'Sigue adelante',
  'Café para funcionar',
  'Protagonista de mi agenda',
  'Look sin esfuerzo',
  'Domingo de té y diario',
  'Buena suerte, siempre',
];

export const DEFAULT_SELECTION: CharacterSelection = {
  name: 'Mi look',
  mood: MOOD_PHRASES[0],
  items: {
    top: 'top-stripes',
    bottom: 'bottom-skirt',
    shoes: 'shoes-boots',
    accessory: 'acc-tote',
    hair: 'hair-long',
    eyes: 'eyes-classic',
    mouth: 'mouth-smile',
    skin: 'skin-freckles',
    background: 'bg-grid',
  },
  colors: {
    background: BACKGROUND_PALETTE[0].hex,
    skin: SKIN_PALETTE[1].hex,
    hair: HAIR_PALETTE[1].hex,
    top: TOP_PALETTE[1].hex,
    bottom: BOTTOM_PALETTE[1].hex,
    shoes: SHOES_PALETTE[1].hex,
    accessory: ACCESSORY_PALETTE[0].hex,
    topDetail: '#e3173a',
    bottomDetail: '#e3173a',
    shoesDetail: '#fbf8f4',
    accessoryDetail: '#fbf8f4',
    lips: '#e3173a',
  },
};

export const LOOK_PRESETS: LookPreset[] = [
  {
    id: 'preset-rojo-negro',
    label: 'Rojo y negro',
    tagline: 'Cardigan rojo, falda negra y moño',
    selection: {
      name: 'Rojo y negro',
      mood: 'Sigue adelante',
      items: {
        top: 'top-cardigan',
        bottom: 'bottom-skirt',
        shoes: 'shoes-maryjane',
        accessory: 'acc-bow',
        hair: 'hair-long',
        eyes: 'eyes-sparkle',
        mouth: 'mouth-cherry',
        skin: 'skin-freckles',
        background: 'bg-grid',
      },
      colors: {
        background: BACKGROUND_PALETTE[0].hex,
        skin: SKIN_PALETTE[0].hex,
        hair: HAIR_PALETTE[1].hex,
        top: TOP_PALETTE[0].hex,
        bottom: '#25201f',
        shoes: '#25201f',
        accessory: '#e3173a',
        topDetail: '#fbf8f4',
        bottomDetail: '#e3173a',
        shoesDetail: '#fbf8f4',
        accessoryDetail: '#fbf8f4',
        lips: '#e3173a',
      },
    },
  },
  {
    id: 'preset-balcon',
    label: 'Noche de balcón',
    tagline: 'Marinera roja, jeans y estrellas',
    selection: {
      name: 'Noche de balcón',
      mood: 'Domingo de té y diario',
      items: {
        top: 'top-stripes',
        bottom: 'bottom-wide',
        shoes: 'shoes-boots',
        accessory: 'acc-none',
        hair: 'hair-long',
        eyes: 'eyes-happy',
        mouth: 'mouth-smile',
        skin: 'skin-freckles',
        background: 'bg-stars',
      },
      colors: {
        background: BACKGROUND_PALETTE[4].hex,
        skin: SKIN_PALETTE[2].hex,
        hair: HAIR_PALETTE[1].hex,
        top: '#fbf8f4',
        bottom: BOTTOM_PALETTE[1].hex,
        shoes: SHOES_PALETTE[3].hex,
        accessory: ACCESSORY_PALETTE[0].hex,
        topDetail: '#e3173a',
        bottomDetail: '#e3173a',
        shoesDetail: '#fbf8f4',
        accessoryDetail: '#fbf8f4',
        lips: '#c98579',
      },
    },
  },
  {
    id: 'preset-magnolio',
    label: 'Magnolio',
    tagline: 'Blusa cuello bobo, falda y flor',
    selection: {
      name: 'Magnolio',
      mood: 'Buena suerte, siempre',
      items: {
        top: 'top-blouse',
        bottom: 'bottom-dress',
        shoes: 'shoes-maryjane',
        accessory: 'acc-flower',
        hair: 'hair-buns',
        eyes: 'eyes-sparkle',
        mouth: 'mouth-cherry',
        skin: 'skin-soft',
        background: 'bg-dots',
      },
      colors: {
        background: BACKGROUND_PALETTE[2].hex,
        skin: SKIN_PALETTE[4].hex,
        hair: HAIR_PALETTE[0].hex,
        top: TOP_PALETTE[4].hex,
        bottom: BOTTOM_PALETTE[2].hex,
        shoes: SHOES_PALETTE[1].hex,
        accessory: ACCESSORY_PALETTE[2].hex,
        topDetail: '#fbf8f4',
        bottomDetail: '#fbf8f4',
        shoesDetail: '#f39bb0',
        accessoryDetail: '#e2b14d',
        lips: '#b8235a',
      },
    },
  },
  {
    id: 'preset-cafe',
    label: 'Café para funcionar',
    tagline: 'Chaleco rojo, sastrero y lentes',
    selection: {
      name: 'Café para funcionar',
      mood: 'Café para funcionar',
      items: {
        top: 'top-sweater',
        bottom: 'bottom-pants',
        shoes: 'shoes-sneakers',
        accessory: 'acc-glasses',
        hair: 'hair-curly',
        eyes: 'eyes-wink',
        mouth: 'mouth-laugh',
        skin: 'skin-hearts',
        background: 'bg-sun',
      },
      colors: {
        background: BACKGROUND_PALETTE[3].hex,
        skin: SKIN_PALETTE[3].hex,
        hair: HAIR_PALETTE[2].hex,
        top: TOP_PALETTE[0].hex,
        bottom: BOTTOM_PALETTE[3].hex,
        shoes: SHOES_PALETTE[2].hex,
        accessory: ACCESSORY_PALETTE[0].hex,
        topDetail: '#fbf8f4',
        bottomDetail: '#e3173a',
        shoesDetail: '#25201f',
        accessoryDetail: '#fbf8f4',
        lips: '#ef7a5f',
      },
    },
  },
];
