import type {
  CatalogItem,
  CharacterSelection,
  ColorOption,
  LayerCategory,
  LookPreset,
} from '../types/character';

export const CATEGORY_META: { id: LayerCategory; label: string }[] = [
  { id: 'top', label: 'Arriba' },
  { id: 'bottom', label: 'Abajo' },
  { id: 'shoes', label: 'Calzado' },
  { id: 'accessory', label: 'Accesorios' },
  { id: 'hair', label: 'Pelo' },
  { id: 'eyes', label: 'Ojos' },
  { id: 'mouth', label: 'Expresión' },
  { id: 'skin', label: 'Piel' },
  { id: 'background', label: 'Fondo' },
];

export const SKIN_PALETTE: ColorOption[] = [
  { id: 'porcelana', label: 'Porcelana', hex: '#fde7d8' },
  { id: 'durazno', label: 'Durazno', hex: '#f7cfb5' },
  { id: 'trigo', label: 'Trigo', hex: '#e7b590' },
  { id: 'canela', label: 'Canela', hex: '#c88d67' },
  { id: 'cacao', label: 'Cacao', hex: '#946144' },
  { id: 'espresso', label: 'Espresso', hex: '#68412d' },
];

export const HAIR_PALETTE: ColorOption[] = [
  { id: 'tinta', label: 'Negro tinta', hex: '#2e2624' },
  { id: 'castano', label: 'Castaño', hex: '#5f4030' },
  { id: 'avellana', label: 'Avellana', hex: '#8b5e3c' },
  { id: 'cobrizo', label: 'Cobrizo', hex: '#b65432' },
  { id: 'miel', label: 'Rubio miel', hex: '#d8a657' },
  { id: 'rosa', label: 'Rosa pastel', hex: '#e195a8' },
  { id: 'lavanda', label: 'Lavanda', hex: '#9b8cc4' },
];

export const TOP_PALETTE: ColorOption[] = [
  { id: 'terracota', label: 'Terracota', hex: '#d96b52' },
  { id: 'salvia', label: 'Salvia', hex: '#88a487' },
  { id: 'mostaza', label: 'Mostaza', hex: '#e2b14d' },
  { id: 'crema', label: 'Crema', hex: '#f5ede0' },
  { id: 'rosa-diario', label: 'Rosa diario', hex: '#de8798' },
  { id: 'denim', label: 'Azul denim', hex: '#6a89a7' },
  { id: 'grafito', label: 'Grafito', hex: '#433c39' },
];

export const BOTTOM_PALETTE: ColorOption[] = [
  { id: 'denim', label: 'Denim', hex: '#5c7c9d' },
  { id: 'arena', label: 'Arena', hex: '#d9c5a9' },
  { id: 'oliva', label: 'Oliva', hex: '#71876b' },
  { id: 'terracota', label: 'Terracota', hex: '#c7644f' },
  { id: 'cuadros', label: 'Burdeo', hex: '#8f4a53' },
  { id: 'grafito', label: 'Grafito', hex: '#3e3836' },
];

export const SHOES_PALETTE: ColorOption[] = [
  { id: 'charol', label: 'Negro charol', hex: '#382e2b' },
  { id: 'rojo', label: 'Rojo frutilla', hex: '#c94c4c' },
  { id: 'crema', label: 'Crema', hex: '#f5efe4' },
  { id: 'cuero', label: 'Cuero miel', hex: '#a4643f' },
  { id: 'salvia', label: 'Salvia', hex: '#739173' },
];

export const BACKGROUND_PALETTE: ColorOption[] = [
  { id: 'papel', label: 'Papel agenda', hex: '#f8efe2' },
  { id: 'rubor', label: 'Rubor suave', hex: '#fbe4df' },
  { id: 'menta', label: 'Menta diario', hex: '#e4f0e7' },
  { id: 'cielo', label: 'Cielo claro', hex: '#e3eef8' },
  { id: 'lavanda-suave', label: 'Lavanda', hex: '#eee8f8' },
  { id: 'sol', label: 'Sol tibio', hex: '#fcf1d6' },
];

export const ACCESSORY_PALETTE: ColorOption[] = [
  { id: 'dorado', label: 'Dorado', hex: '#d39f42' },
  { id: 'terracota', label: 'Terracota', hex: '#d96b52' },
  { id: 'salvia', label: 'Salvia', hex: '#6f9271' },
  { id: 'tinta', label: 'Tinta', hex: '#3a302d' },
  { id: 'rosa', label: 'Rosa', hex: '#df8aa0' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // Arriba (Tops)
  { id: 'top-sweater', category: 'top', label: 'Chaleco cuello alto' },
  { id: 'top-stripes', category: 'top', label: 'Polera rayas' },
  { id: 'top-cardigan', category: 'top', label: 'Cardigan botones' },
  { id: 'top-blouse', category: 'top', label: 'Blusa cuello bobo' },
  { id: 'top-hoodie', category: 'top', label: 'Polerón cozy' },

  // Abajo (Bottoms / Vestidos)
  { id: 'bottom-pants', category: 'bottom', label: 'Pantalón recto' },
  { id: 'bottom-skirt', category: 'bottom', label: 'Falda plisada' },
  { id: 'bottom-wide', category: 'bottom', label: 'Jeans anchos' },
  { id: 'bottom-dress', category: 'bottom', label: 'Vestido tirantes' },
  { id: 'bottom-overall', category: 'bottom', label: 'Jardinera' },

  // Calzado
  { id: 'shoes-maryjane', category: 'shoes', label: 'Mary Janes' },
  { id: 'shoes-sneakers', category: 'shoes', label: 'Zapatillas' },
  { id: 'shoes-boots', category: 'shoes', label: 'Botines' },
  { id: 'shoes-loafers', category: 'shoes', label: 'Mocasines' },

  // Accesorios
  { id: 'acc-none', category: 'accessory', label: 'Sin accesorio' },
  { id: 'acc-tote', category: 'accessory', label: 'Cartera tote' },
  { id: 'acc-glasses', category: 'accessory', label: 'Lentes redondos' },
  { id: 'acc-beret', category: 'accessory', label: 'Boina ilustradora' },
  { id: 'acc-scarf', category: 'accessory', label: 'Bufanda tejida' },
  { id: 'acc-flower', category: 'accessory', label: 'Flor en el pelo' },

  // Pelo
  { id: 'hair-bob', category: 'hair', label: 'Melena bob' },
  { id: 'hair-long', category: 'hair', label: 'Largo ondulado' },
  { id: 'hair-buns', category: 'hair', label: 'Dos tomates' },
  { id: 'hair-curly', category: 'hair', label: 'Rizos volumen' },
  { id: 'hair-short', category: 'hair', label: 'Corto chasquilla' },

  // Ojos
  { id: 'eyes-classic', category: 'eyes', label: 'Clásicos Julieta' },
  { id: 'eyes-happy', category: 'eyes', label: 'Sonriendo' },
  { id: 'eyes-wink', category: 'eyes', label: 'Guiño' },
  { id: 'eyes-sparkle', category: 'eyes', label: 'Brillantes' },

  // Boca / Expresión
  { id: 'mouth-smile', category: 'mouth', label: 'Sonrisa suave' },
  { id: 'mouth-laugh', category: 'mouth', label: 'Risa abierta' },
  { id: 'mouth-cat', category: 'mouth', label: 'Tierna' },
  { id: 'mouth-calm', category: 'mouth', label: 'Tranquila' },

  // Piel / Detalles rostro
  { id: 'skin-soft', category: 'skin', label: 'Rubor suave' },
  { id: 'skin-freckles', category: 'skin', label: 'Pecas + rubor' },
  { id: 'skin-hearts', category: 'skin', label: 'Corazoncito' },

  // Fondos
  { id: 'bg-dots', category: 'background', label: 'Puntitos agenda' },
  { id: 'bg-grid', category: 'background', label: 'Cuaderno grilla' },
  { id: 'bg-sun', category: 'background', label: 'Aureola solar' },
  { id: 'bg-stars', category: 'background', label: 'Estrellitas' },
];

export const MOOD_PHRASES: string[] = [
  'Modo café y agenda',
  'Tarde de diario y calma',
  'Creando bonito',
  'Paseo entre hojitas',
  'Soñando despierta',
  'Día de pausa y té',
];

export const DEFAULT_SELECTION: CharacterSelection = {
  name: 'Mi Julieta',
  mood: MOOD_PHRASES[0],
  items: {
    top: 'top-sweater',
    bottom: 'bottom-skirt',
    shoes: 'shoes-maryjane',
    accessory: 'acc-tote',
    hair: 'hair-bob',
    eyes: 'eyes-classic',
    mouth: 'mouth-smile',
    skin: 'skin-freckles',
    background: 'bg-dots',
  },
  colors: {
    background: BACKGROUND_PALETTE[0].hex,
    skin: SKIN_PALETTE[1].hex,
    hair: HAIR_PALETTE[1].hex,
    top: TOP_PALETTE[0].hex,
    bottom: BOTTOM_PALETTE[0].hex,
    shoes: SHOES_PALETTE[0].hex,
    accessory: ACCESSORY_PALETTE[1].hex,
  },
};

export const LOOK_PRESETS: LookPreset[] = [
  {
    id: 'preset-cafe',
    label: 'Mañana de café',
    tagline: 'Chaleco tibio, falda y tote',
    selection: {
      name: 'Mañana de café',
      mood: 'Modo café y agenda',
      items: {
        top: 'top-sweater',
        bottom: 'bottom-skirt',
        shoes: 'shoes-maryjane',
        accessory: 'acc-tote',
        hair: 'hair-bob',
        eyes: 'eyes-classic',
        mouth: 'mouth-smile',
        skin: 'skin-freckles',
        background: 'bg-dots',
      },
      colors: {
        background: BACKGROUND_PALETTE[0].hex,
        skin: SKIN_PALETTE[1].hex,
        hair: HAIR_PALETTE[1].hex,
        top: TOP_PALETTE[0].hex,
        bottom: BOTTOM_PALETTE[1].hex,
        shoes: SHOES_PALETTE[3].hex,
        accessory: ACCESSORY_PALETTE[1].hex,
      },
    },
  },
  {
    id: 'preset-diario',
    label: 'Tarde de diario',
    tagline: 'Polera rayas, jeans y boina',
    selection: {
      name: 'Tarde de diario',
      mood: 'Tarde de diario y calma',
      items: {
        top: 'top-stripes',
        bottom: 'bottom-wide',
        shoes: 'shoes-loafers',
        accessory: 'acc-beret',
        hair: 'hair-long',
        eyes: 'eyes-happy',
        mouth: 'mouth-cat',
        skin: 'skin-soft',
        background: 'bg-grid',
      },
      colors: {
        background: BACKGROUND_PALETTE[1].hex,
        skin: SKIN_PALETTE[0].hex,
        hair: HAIR_PALETTE[3].hex,
        top: TOP_PALETTE[4].hex,
        bottom: BOTTOM_PALETTE[0].hex,
        shoes: SHOES_PALETTE[1].hex,
        accessory: ACCESSORY_PALETTE[1].hex,
      },
    },
  },
  {
    id: 'preset-botanico',
    label: 'Paseo botánico',
    tagline: 'Jardinera salvia y zapatillas',
    selection: {
      name: 'Paseo botánico',
      mood: 'Paseo entre hojitas',
      items: {
        top: 'top-blouse',
        bottom: 'bottom-overall',
        shoes: 'shoes-sneakers',
        accessory: 'acc-flower',
        hair: 'hair-buns',
        eyes: 'eyes-sparkle',
        mouth: 'mouth-laugh',
        skin: 'skin-hearts',
        background: 'bg-sun',
      },
      colors: {
        background: BACKGROUND_PALETTE[2].hex,
        skin: SKIN_PALETTE[2].hex,
        hair: HAIR_PALETTE[0].hex,
        top: TOP_PALETTE[3].hex,
        bottom: BOTTOM_PALETTE[2].hex,
        shoes: SHOES_PALETTE[2].hex,
        accessory: ACCESSORY_PALETTE[4].hex,
      },
    },
  },
  {
    id: 'preset-lluvia',
    label: 'Lluvia y té',
    tagline: 'Cardigan, botines y bufanda',
    selection: {
      name: 'Lluvia y té',
      mood: 'Día de pausa y té',
      items: {
        top: 'top-cardigan',
        bottom: 'bottom-pants',
        shoes: 'shoes-boots',
        accessory: 'acc-scarf',
        hair: 'hair-curly',
        eyes: 'eyes-wink',
        mouth: 'mouth-calm',
        skin: 'skin-freckles',
        background: 'bg-stars',
      },
      colors: {
        background: BACKGROUND_PALETTE[3].hex,
        skin: SKIN_PALETTE[3].hex,
        hair: HAIR_PALETTE[2].hex,
        top: TOP_PALETTE[2].hex,
        bottom: BOTTOM_PALETTE[5].hex,
        shoes: SHOES_PALETTE[0].hex,
        accessory: ACCESSORY_PALETTE[2].hex,
      },
    },
  },
];
