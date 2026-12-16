import {
  ACCESSORY_PALETTE,
  HAIR_PALETTE,
  OUTFIT_PALETTE,
  SKIN_PALETTE,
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
    label: 'Foto de amigos',
    description: 'Tú, Julieta y sus amigos del universo',
  },
  {
    id: 'cafe-julieta',
    label: 'Tarde con Julieta',
    description: 'Mesa de diario, café y buena charla',
  },
  {
    id: 'solo',
    label: 'Retrato solo',
    description: 'Tu personaje protagonista en el escenario',
  },
];

export const SCENARIOS: ScenarioOption[] = [
  {
    id: 'escritorio',
    label: 'Escritorio agenda',
    bgHex: '#f8efe2',
    accentHex: '#d96b52',
  },
  {
    id: 'cafeteria',
    label: 'Cafetería',
    bgHex: '#f6e4d2',
    accentHex: '#b86843',
  },
  {
    id: 'parque',
    label: 'Parque y picnic',
    bgHex: '#e4f0e3',
    accentHex: '#6f9470',
  },
  {
    id: 'atardecer',
    label: 'Atardecer',
    bgHex: '#fae0d6',
    accentHex: '#d67874',
  },
  {
    id: 'lluvia',
    label: 'Ventana lluvia',
    bgHex: '#dfe9f2',
    accentHex: '#6c8da8',
  },
];

/** Personaje base de Julieta (placeholder reemplazable por su ilustración oficial) */
export const JULIETA_CHARACTER: CharacterSelection = {
  name: 'Julieta',
  mood: 'Modo café y agenda',
  items: {
    background: 'bg-dots',
    skin: 'skin-freckles',
    hair: 'hair-bob',
    eyes: 'eyes-happy',
    mouth: 'mouth-smile',
    outfit: 'outfit-stripes',
    accessory: 'acc-beret',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[1].hex,
    hair: HAIR_PALETTE[3].hex,
    outfit: OUTFIT_PALETTE[0].hex,
    accessory: ACCESSORY_PALETTE[1].hex,
  },
};

/** Amigos del ecosistema Julieta para la foto grupal */
export const FRIEND_ONE_CHARACTER: CharacterSelection = {
  name: 'Sofi',
  mood: 'Creando bonito',
  items: {
    background: 'bg-dots',
    skin: 'skin-soft',
    hair: 'hair-curly',
    eyes: 'eyes-classic',
    mouth: 'mouth-laugh',
    outfit: 'outfit-overall',
    accessory: 'acc-glasses',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[4].hex,
    hair: HAIR_PALETTE[0].hex,
    outfit: OUTFIT_PALETTE[1].hex,
    accessory: ACCESSORY_PALETTE[0].hex,
  },
};

export const FRIEND_TWO_CHARACTER: CharacterSelection = {
  name: 'Mateo',
  mood: 'Día de pausa y té',
  items: {
    background: 'bg-dots',
    skin: 'skin-hearts',
    hair: 'hair-short',
    eyes: 'eyes-wink',
    mouth: 'mouth-cat',
    outfit: 'outfit-sweater',
    accessory: 'acc-scarf',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[2].hex,
    hair: HAIR_PALETTE[1].hex,
    outfit: OUTFIT_PALETTE[2].hex,
    accessory: ACCESSORY_PALETTE[2].hex,
  },
};
