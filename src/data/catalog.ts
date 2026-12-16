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
  { id: 'hair', label: 'Hair' },
  { id: 'eyes', label: 'Mirada' },
  { id: 'mouth', label: 'Expresión' },
  { id: 'skin', label: 'Glow' },
  { id: 'background', label: 'Backdrop' },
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
  { id: 'crema', label: 'Butter cream', hex: '#f5ede0' },
  { id: 'rosa-diario', label: 'Blush', hex: '#de8798' },
  { id: 'denim', label: 'Denim blue', hex: '#6a89a7' },
  { id: 'grafito', label: 'Noir', hex: '#433c39' },
];

export const BOTTOM_PALETTE: ColorOption[] = [
  { id: 'denim', label: 'Indigo denim', hex: '#5c7c9d' },
  { id: 'arena', label: 'Sand', hex: '#d9c5a9' },
  { id: 'oliva', label: 'Olive', hex: '#71876b' },
  { id: 'terracota', label: 'Terracota', hex: '#c7644f' },
  { id: 'cuadros', label: 'Burgundy', hex: '#8f4a53' },
  { id: 'grafito', label: 'Charcoal', hex: '#3e3836' },
];

export const SHOES_PALETTE: ColorOption[] = [
  { id: 'charol', label: 'Charol noir', hex: '#382e2b' },
  { id: 'rojo', label: 'Cherry red', hex: '#c94c4c' },
  { id: 'crema', label: 'Off-white', hex: '#f5efe4' },
  { id: 'cuero', label: 'Cuero miel', hex: '#a4643f' },
  { id: 'salvia', label: 'Sage', hex: '#739173' },
];

export const BACKGROUND_PALETTE: ColorOption[] = [
  { id: 'papel', label: 'Papel editorial', hex: '#f8efe2' },
  { id: 'rubor', label: 'Soft blush', hex: '#fbe4df' },
  { id: 'menta', label: 'Matcha milk', hex: '#e4f0e7' },
  { id: 'cielo', label: 'Sky mist', hex: '#e3eef8' },
  { id: 'lavanda-suave', label: 'Lilac', hex: '#eee8f8' },
  { id: 'sol', label: 'Butter sun', hex: '#fcf1d6' },
];

export const ACCESSORY_PALETTE: ColorOption[] = [
  { id: 'dorado', label: 'Gold', hex: '#d39f42' },
  { id: 'terracota', label: 'Terracota', hex: '#d96b52' },
  { id: 'salvia', label: 'Salvia', hex: '#6f9271' },
  { id: 'tinta', label: 'Noir', hex: '#3a302d' },
  { id: 'rosa', label: 'Blush', hex: '#df8aa0' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // Tops
  { id: 'top-sweater', category: 'top', label: 'Turtleneck knit' },
  { id: 'top-stripes', category: 'top', label: 'Breton stripes' },
  { id: 'top-cardigan', category: 'top', label: 'Cardigan botones' },
  { id: 'top-blouse', category: 'top', label: 'Blusa cuello bobo' },
  { id: 'top-hoodie', category: 'top', label: 'Hoodie effortless' },

  // Bottoms
  { id: 'bottom-pants', category: 'bottom', label: 'Tailored pants' },
  { id: 'bottom-skirt', category: 'bottom', label: 'Falda tableada' },
  { id: 'bottom-wide', category: 'bottom', label: 'Wide-leg denim' },
  { id: 'bottom-dress', category: 'bottom', label: 'Pinafore dress' },
  { id: 'bottom-overall', category: 'bottom', label: 'Overall utility' },

  // Zapatos
  { id: 'shoes-maryjane', category: 'shoes', label: 'Mary Janes' },
  { id: 'shoes-sneakers', category: 'shoes', label: 'Chunky sneakers' },
  { id: 'shoes-boots', category: 'shoes', label: 'Ankle boots' },
  { id: 'shoes-loafers', category: 'shoes', label: 'Loafers clásicos' },

  // Accesorios
  { id: 'acc-none', category: 'accessory', label: 'Minimal (sin extra)' },
  { id: 'acc-tote', category: 'accessory', label: 'Tote bag statement' },
  { id: 'acc-glasses', category: 'accessory', label: 'Lentes editorial' },
  { id: 'acc-beret', category: 'accessory', label: 'Boina parisina' },
  { id: 'acc-scarf', category: 'accessory', label: 'Bufanda cozy' },
  { id: 'acc-flower', category: 'accessory', label: 'Flor en el pelo' },

  // Hair
  { id: 'hair-bob', category: 'hair', label: 'French bob' },
  { id: 'hair-long', category: 'hair', label: 'Soft waves' },
  { id: 'hair-buns', category: 'hair', label: 'Space buns' },
  { id: 'hair-curly', category: 'hair', label: 'Curly volumen' },
  { id: 'hair-short', category: 'hair', label: 'Pixie chic' },

  // Mirada
  { id: 'eyes-classic', category: 'eyes', label: 'Clásicos Julieta' },
  { id: 'eyes-happy', category: 'eyes', label: 'Smiling eyes' },
  { id: 'eyes-wink', category: 'eyes', label: 'Guiño cómplice' },
  { id: 'eyes-sparkle', category: 'eyes', label: 'Glow sparkle' },

  // Expresión
  { id: 'mouth-smile', category: 'mouth', label: 'Sonrisa soft' },
  { id: 'mouth-laugh', category: 'mouth', label: 'Risa espontánea' },
  { id: 'mouth-cat', category: 'mouth', label: 'Sweet mood' },
  { id: 'mouth-calm', category: 'mouth', label: 'Cool & calm' },

  // Glow (piel y rubor)
  { id: 'skin-soft', category: 'skin', label: 'Blush natural' },
  { id: 'skin-freckles', category: 'skin', label: 'Pecas sun-kissed' },
  { id: 'skin-hearts', category: 'skin', label: 'Sticker corazón' },

  // Backdrop
  { id: 'bg-dots', category: 'background', label: 'Papel puntitos' },
  { id: 'bg-grid', category: 'background', label: 'Grilla editorial' },
  { id: 'bg-sun', category: 'background', label: 'Golden halo' },
  { id: 'bg-stars', category: 'background', label: 'Sparkles' },
];

export const MOOD_PHRASES: string[] = [
  'Coffee run & agenda',
  'Main character en calma',
  'Soft girl, full look',
  'Streetstyle de tarde',
  'Domingos de té y diario',
  'Creando bonito',
];

export const DEFAULT_SELECTION: CharacterSelection = {
  name: 'Mi Look Julieta',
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
    label: 'Coffee Run',
    tagline: 'Turtleneck, falda tableada & tote',
    selection: {
      name: 'Coffee Run',
      mood: 'Coffee run & agenda',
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
    label: 'Parisian Diary',
    tagline: 'Breton stripes, wide-leg & boina',
    selection: {
      name: 'Parisian Diary',
      mood: 'Main character en calma',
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
    label: 'Botanic Chic',
    tagline: 'Overall salvia & chunky sneakers',
    selection: {
      name: 'Botanic Chic',
      mood: 'Soft girl, full look',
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
    label: 'Rainy Cozy',
    tagline: 'Cardigan mostaza, boots & bufanda',
    selection: {
      name: 'Rainy Cozy',
      mood: 'Domingos de té y diario',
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
