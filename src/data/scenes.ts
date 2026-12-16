import {
  ACCESSORY_PALETTE,
  BOTTOM_PALETTE,
  HAIR_PALETTE,
  SHOES_PALETTE,
  SKIN_PALETTE,
  TOP_PALETTE,
} from './catalog';
import type { CharacterSelection, ScenarioOption, SceneTemplate } from '../types/character';

export const SCENE_TEMPLATES: SceneTemplate[] = [
  {
    id: 'selfie-julieta',
    label: 'Selfie con Julieta',
    description: 'Encuadre polaroid junto a Julieta',
  },
  {
    id: 'amigos',
    label: 'Streetstyle con amigas',
    description: 'Tú, Julieta y el crew de cuerpo completo',
  },
  {
    id: 'cafe-julieta',
    label: 'Coffee date con Julieta',
    description: 'Look del día, café y agenda abierta',
  },
  {
    id: 'solo',
    label: 'Portada Solo',
    description: 'Tu outfit completo en modo editorial',
  },
];

export const SCENARIOS: ScenarioOption[] = [
  {
    id: 'escritorio',
    label: 'Estudio & Agenda',
    bgHex: '#f8efe2',
    accentHex: '#d96b52',
  },
  {
    id: 'cafeteria',
    label: 'Café de especialidad',
    bgHex: '#f6e4d2',
    accentHex: '#b86843',
  },
  {
    id: 'parque',
    label: 'Picnic en el parque',
    bgHex: '#e4f0e3',
    accentHex: '#6f9470',
  },
  {
    id: 'atardecer',
    label: 'Golden hour',
    bgHex: '#fae0d6',
    accentHex: '#d67874',
  },
  {
    id: 'lluvia',
    label: 'Día de lluvia',
    bgHex: '#dfe9f2',
    accentHex: '#6c8da8',
  },
];

/** Julieta (pelo negro caracteristico, placeholder reemplazable por arte oficial de Florencia) */
export const JULIETA_CHARACTER: CharacterSelection = {
  name: 'Julieta',
  mood: 'Coffee run & agenda',
  items: {
    top: 'top-stripes',
    bottom: 'bottom-skirt',
    shoes: 'shoes-maryjane',
    accessory: 'acc-beret',
    hair: 'hair-bob',
    eyes: 'eyes-happy',
    mouth: 'mouth-smile',
    skin: 'skin-freckles',
    background: 'bg-dots',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[1].hex,
    hair: HAIR_PALETTE[0].hex,
    top: TOP_PALETTE[0].hex,
    bottom: BOTTOM_PALETTE[0].hex,
    shoes: SHOES_PALETTE[1].hex,
    accessory: ACCESSORY_PALETTE[1].hex,
  },
};

/** Amiga 1 del universo (placeholder) */
export const FRIEND_ONE_CHARACTER: CharacterSelection = {
  name: 'Sofi',
  mood: 'Soft girl, full look',
  items: {
    top: 'top-blouse',
    bottom: 'bottom-overall',
    shoes: 'shoes-sneakers',
    accessory: 'acc-glasses',
    hair: 'hair-curly',
    eyes: 'eyes-classic',
    mouth: 'mouth-laugh',
    skin: 'skin-soft',
    background: 'bg-dots',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[4].hex,
    hair: HAIR_PALETTE[1].hex,
    top: TOP_PALETTE[3].hex,
    bottom: BOTTOM_PALETTE[2].hex,
    shoes: SHOES_PALETTE[2].hex,
    accessory: ACCESSORY_PALETTE[0].hex,
  },
};

/** Amigo 2 del universo (placeholder) */
export const FRIEND_TWO_CHARACTER: CharacterSelection = {
  name: 'Mateo',
  mood: 'Streetstyle de tarde',
  items: {
    top: 'top-hoodie',
    bottom: 'bottom-pants',
    shoes: 'shoes-boots',
    accessory: 'acc-scarf',
    hair: 'hair-short',
    eyes: 'eyes-wink',
    mouth: 'mouth-cat',
    skin: 'skin-hearts',
    background: 'bg-dots',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[2].hex,
    hair: HAIR_PALETTE[2].hex,
    top: TOP_PALETTE[2].hex,
    bottom: BOTTOM_PALETTE[5].hex,
    shoes: SHOES_PALETTE[3].hex,
    accessory: ACCESSORY_PALETTE[2].hex,
  },
};
