import type {
  CatalogItem,
  CategoryMeta,
  CharacterSelection,
  ColorOption,
  LookPreset,
} from '../types/character';

export const SKIN_PALETTE: ColorOption[] = [
  { id: 'porcelana', label: 'Porcelana', hex: '#fde6d8' },
  { id: 'durazno', label: 'Durazno', hex: '#f7cfb6' },
  { id: 'miel', label: 'Miel', hex: '#e5b18a' },
  { id: 'canela', label: 'Canela', hex: '#c88b62' },
  { id: 'cacao', label: 'Cacao', hex: '#945b3c' },
  { id: 'espresso', label: 'Espresso', hex: '#633a27' },
];

export const HAIR_PALETTE: ColorOption[] = [
  { id: 'azabache', label: 'Azabache', hex: '#2e2421' },
  { id: 'castano', label: 'Castano', hex: '#624132' },
  { id: 'avellana', label: 'Avellana', hex: '#946243' },
  { id: 'cobrizo', label: 'Cobrizo', hex: '#c65d3b' },
  { id: 'trigo', label: 'Trigo', hex: '#dfb469' },
  { id: 'rosa', label: 'Rosa pastel', hex: '#e296a5' },
  { id: 'lavanda', label: 'Lavanda', hex: '#9e8cc4' },
];

export const OUTFIT_PALETTE: ColorOption[] = [
  { id: 'terracota', label: 'Terracota', hex: '#d96b52' },
  { id: 'salvia', label: 'Salvia', hex: '#88a487' },
  { id: 'mostaza', label: 'Mostaza', hex: '#e2b14d' },
  { id: 'cielo', label: 'Cielo', hex: '#7ea8c4' },
  { id: 'ciruela', label: 'Ciruela', hex: '#8f5f7a' },
  { id: 'crema', label: 'Crema', hex: '#efe5d5' },
  { id: 'tinta', label: 'Tinta', hex: '#383230' },
];

export const BACKGROUND_PALETTE: ColorOption[] = [
  { id: 'papel', label: 'Papel calido', hex: '#f8efe2' },
  { id: 'rubor', label: 'Rubor', hex: '#fae1dc' },
  { id: 'menta', label: 'Menta suave', hex: '#e3efe4' },
  { id: 'limon', label: 'Mantequilla', hex: '#fbf1cf' },
  { id: 'celeste', label: 'Celeste', hex: '#dfedf6' },
  { id: 'lila', label: 'Lila', hex: '#ece5f7' },
];

export const ACCESSORY_PALETTE: ColorOption[] = [
  { id: 'dorado', label: 'Dorado', hex: '#d8a24a' },
  { id: 'terracota', label: 'Terracota', hex: '#c95c44' },
  { id: 'salvia', label: 'Salvia', hex: '#6f8f6e' },
  { id: 'tinta', label: 'Tinta', hex: '#332925' },
  { id: 'rosa', label: 'Rosa', hex: '#de8798' },
];

export const CATEGORIES: CategoryMeta[] = [
  { id: 'hair', label: 'Pelo', supportsColor: true, palette: HAIR_PALETTE },
  { id: 'eyes', label: 'Ojos', supportsColor: false },
  { id: 'mouth', label: 'Expresion', supportsColor: false },
  { id: 'skin', label: 'Piel', supportsColor: true, palette: SKIN_PALETTE },
  { id: 'outfit', label: 'Ropa', supportsColor: true, palette: OUTFIT_PALETTE },
  { id: 'accessory', label: 'Accesorios', supportsColor: true, palette: ACCESSORY_PALETTE },
  { id: 'background', label: 'Fondo', supportsColor: true, palette: BACKGROUND_PALETTE },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // Pelo
  { id: 'hair-bob', label: 'Melena bob', category: 'hair' },
  { id: 'hair-wavy', label: 'Largo ondulado', category: 'hair' },
  { id: 'hair-buns', label: 'Dos tomates', category: 'hair' },
  { id: 'hair-curly', label: 'Rizos volumen', category: 'hair' },
  { id: 'hair-short', label: 'Corto chasquilla', category: 'hair' },

  // Ojos
  { id: 'eyes-classic', label: 'Clasicos', category: 'eyes' },
  { id: 'eyes-happy', label: 'Sonrientes', category: 'eyes' },
  { id: 'eyes-wink', label: 'Guino', category: 'eyes' },
  { id: 'eyes-dreamy', label: 'Sonadores', category: 'eyes' },

  // Expresion / boca
  { id: 'mouth-smile', label: 'Sonrisa dulce', category: 'mouth' },
  { id: 'mouth-laugh', label: 'Risa abierta', category: 'mouth' },
  { id: 'mouth-calm', label: 'Tranquila', category: 'mouth' },
  { id: 'mouth-cat', label: 'Picara', category: 'mouth' },

  // Piel / mejillas
  { id: 'skin-soft', label: 'Rubor suave', category: 'skin' },
  { id: 'skin-freckles', label: 'Con pecas', category: 'skin' },
  { id: 'skin-hearts', label: 'Mejillas rosadas', category: 'skin' },

  // Ropa
  { id: 'outfit-sweater', label: 'Chaleco cuello alto', category: 'outfit' },
  { id: 'outfit-stripes', label: 'Polera rayas', category: 'outfit' },
  { id: 'outfit-overall', label: 'Jardinera', category: 'outfit' },
  { id: 'outfit-collar', label: 'Blusa cuello', category: 'outfit' },

  // Accesorios
  { id: 'acc-none', label: 'Sin accesorio', category: 'accessory', noneOption: true },
  { id: 'acc-glasses', label: 'Lentes redondos', category: 'accessory' },
  { id: 'acc-beret', label: 'Boina ilustradora', category: 'accessory' },
  { id: 'acc-earrings', label: 'Aros flor', category: 'accessory' },
  { id: 'acc-scarf', label: 'Panuelo cuello', category: 'accessory' },

  // Fondos
  { id: 'bg-dots', label: 'Agenda puntitos', category: 'background' },
  { id: 'bg-grid', label: 'Cuaderno cuadricula', category: 'background' },
  { id: 'bg-sun', label: 'Sol calido', category: 'background' },
  { id: 'bg-botanical', label: 'Hojitas diario', category: 'background' },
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
    background: 'bg-dots',
    skin: 'skin-freckles',
    hair: 'hair-bob',
    eyes: 'eyes-classic',
    mouth: 'mouth-smile',
    outfit: 'outfit-sweater',
    accessory: 'acc-glasses',
  },
  colors: {
    background: BACKGROUND_PALETTE[0].hex,
    skin: SKIN_PALETTE[1].hex,
    hair: HAIR_PALETTE[1].hex,
    outfit: OUTFIT_PALETTE[0].hex,
    accessory: ACCESSORY_PALETTE[0].hex,
  },
};

export const LOOK_PRESETS: LookPreset[] = [
  {
    id: 'preset-cafe',
    label: 'Mañana de café',
    tagline: 'Agenda abierta y chaleco tibio',
    selection: {
      name: 'Julieta Café',
      mood: 'Modo café y agenda',
      items: {
        background: 'bg-dots',
        skin: 'skin-freckles',
        hair: 'hair-bob',
        eyes: 'eyes-classic',
        mouth: 'mouth-smile',
        outfit: 'outfit-sweater',
        accessory: 'acc-glasses',
      },
      colors: {
        background: BACKGROUND_PALETTE[0].hex,
        skin: SKIN_PALETTE[1].hex,
        hair: HAIR_PALETTE[1].hex,
        outfit: OUTFIT_PALETTE[0].hex,
        accessory: ACCESSORY_PALETTE[0].hex,
      },
    },
  },
  {
    id: 'preset-diario',
    label: 'Tarde de diario',
    tagline: 'Boina ilustradora y cuaderno',
    selection: {
      name: 'Julieta Taller',
      mood: 'Creando bonito',
      items: {
        background: 'bg-grid',
        skin: 'skin-hearts',
        hair: 'hair-wavy',
        eyes: 'eyes-wink',
        mouth: 'mouth-cat',
        outfit: 'outfit-stripes',
        accessory: 'acc-beret',
      },
      colors: {
        background: BACKGROUND_PALETTE[1].hex,
        skin: SKIN_PALETTE[0].hex,
        hair: HAIR_PALETTE[3].hex,
        outfit: OUTFIT_PALETTE[6].hex,
        accessory: ACCESSORY_PALETTE[1].hex,
      },
    },
  },
  {
    id: 'preset-botanico',
    label: 'Paseo botánico',
    tagline: 'Jardinera salvia y sol suave',
    selection: {
      name: 'Julieta Jardín',
      mood: 'Paseo entre hojitas',
      items: {
        background: 'bg-botanical',
        skin: 'skin-soft',
        hair: 'hair-curly',
        eyes: 'eyes-happy',
        mouth: 'mouth-laugh',
        outfit: 'outfit-overall',
        accessory: 'acc-earrings',
      },
      colors: {
        background: BACKGROUND_PALETTE[2].hex,
        skin: SKIN_PALETTE[3].hex,
        hair: HAIR_PALETTE[0].hex,
        outfit: OUTFIT_PALETTE[1].hex,
        accessory: ACCESSORY_PALETTE[0].hex,
      },
    },
  },
  {
    id: 'preset-lluvia',
    label: 'Lluvia y té',
    tagline: 'Pañuelo suave y tarde tranquila',
    selection: {
      name: 'Julieta Pausa',
      mood: 'Día de pausa y té',
      items: {
        background: 'bg-sun',
        skin: 'skin-soft',
        hair: 'hair-buns',
        eyes: 'eyes-dreamy',
        mouth: 'mouth-calm',
        outfit: 'outfit-collar',
        accessory: 'acc-scarf',
      },
      colors: {
        background: BACKGROUND_PALETTE[4].hex,
        skin: SKIN_PALETTE[2].hex,
        hair: HAIR_PALETTE[6].hex,
        outfit: OUTFIT_PALETTE[4].hex,
        accessory: ACCESSORY_PALETTE[2].hex,
      },
    },
  },
];
