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
    label: 'Foto con amigas',
    description: 'Tú, Julieta y sus amigas de cuerpo completo',
  },
  {
    id: 'cafe-julieta',
    label: 'Tarde de café con Julieta',
    description: 'Look del día, café y agenda abierta',
  },
  {
    id: 'solo',
    label: 'Portada en solitario',
    description: 'Tu look completo en primer plano',
  },
];

export const SCENARIOS: ScenarioOption[] = [
  {
    id: 'escritorio',
    label: 'Página de agenda',
    bgHex: '#fffaf5',
    accentHex: '#e3173a',
  },
  {
    id: 'balcon',
    label: 'Noche de balcón',
    bgHex: '#263566',
    accentHex: '#f6d77a',
  },
  {
    id: 'cafeteria',
    label: 'Cafetería de barrio',
    bgHex: '#fbe9e4',
    accentHex: '#e3173a',
  },
  {
    id: 'parque',
    label: 'Bajo el cerezo',
    bgHex: '#d9e7f6',
    accentHex: '#f39bb0',
  },
  {
    id: 'atardecer',
    label: 'Hora dorada',
    bgHex: '#fae0d6',
    accentHex: '#d67874',
  },
  {
    id: 'lluvia',
    label: 'Ventana con lluvia',
    bgHex: '#dfe9f2',
    accentHex: '#6c8da8',
  },
];

/** Julieta en rojo y negro (pelo negro característico, placeholder reemplazable por arte oficial de Florencia) */
export const JULIETA_CHARACTER: CharacterSelection = {
  name: 'Julieta',
  mood: 'Sigue adelante',
  items: {
    top: 'top-hearts',
    bottom: 'bottom-skirt',
    shoes: 'shoes-boots',
    accessory: 'acc-none',
    hair: 'hair-bob',
    eyes: 'eyes-classic',
    mouth: 'mouth-cherry',
    skin: 'skin-freckles',
    background: 'bg-grid',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[0].hex,
    hair: HAIR_PALETTE[0].hex,
    top: '#fbf8f4',
    bottom: BOTTOM_PALETTE[0].hex,
    shoes: SHOES_PALETTE[0].hex,
    accessory: ACCESSORY_PALETTE[0].hex,
    topDetail: '#e3173a',
    bottomDetail: '#25201f',
    shoesDetail: '#fbf8f4',
    accessoryDetail: '#fbf8f4',
    lips: '#e3173a',
  },
};

/** Ale, mejor amiga de Julieta con pelo rojo (placeholder) */
export const FRIEND_ONE_CHARACTER: CharacterSelection = {
  name: 'Ale',
  mood: 'Look sin esfuerzo',
  items: {
    top: 'top-stripes',
    bottom: 'bottom-wide',
    shoes: 'shoes-sneakers',
    accessory: 'acc-none',
    hair: 'hair-long',
    eyes: 'eyes-classic',
    mouth: 'mouth-smile',
    skin: 'skin-soft',
    background: 'bg-grid',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[0].hex,
    hair: HAIR_PALETTE[3].hex,
    top: '#fbf8f4',
    bottom: BOTTOM_PALETTE[1].hex,
    shoes: SHOES_PALETTE[2].hex,
    accessory: ACCESSORY_PALETTE[0].hex,
    topDetail: '#25201f',
    bottomDetail: '#fbf8f4',
    shoesDetail: '#fbf8f4',
    accessoryDetail: '#fbf8f4',
    lips: '#d98a8f',
  },
};

/** Max, amigo de Julieta de pelo negro despeinado (placeholder) */
export const FRIEND_TWO_CHARACTER: CharacterSelection = {
  name: 'Max',
  mood: 'Café para funcionar',
  items: {
    top: 'top-hoodie',
    bottom: 'bottom-pants',
    shoes: 'shoes-sneakers',
    accessory: 'acc-none',
    hair: 'hair-short',
    eyes: 'eyes-happy',
    mouth: 'mouth-smile',
    skin: 'skin-soft',
    background: 'bg-grid',
  },
  colors: {
    background: 'transparent',
    skin: SKIN_PALETTE[1].hex,
    hair: HAIR_PALETTE[0].hex,
    top: TOP_PALETTE[0].hex,
    bottom: BOTTOM_PALETTE[0].hex,
    shoes: SHOES_PALETTE[1].hex,
    accessory: ACCESSORY_PALETTE[1].hex,
    topDetail: '#fbf8f4',
    bottomDetail: '#e3173a',
    shoesDetail: '#fbf8f4',
    accessoryDetail: '#fbf8f4',
    lips: '#c98579',
  },
};
