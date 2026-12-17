export type LayerCategory =
  | 'top'
  | 'bottom'
  | 'shoes'
  | 'accessory'
  | 'hair'
  | 'eyes'
  | 'mouth'
  | 'skin'
  | 'background';

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface CatalogItem {
  id: string;
  category: LayerCategory;
  label: string;
  /** Ruta opcional a PNG/SVG transparente (1080x1080) ilustrado por Florencia */
  assetUrl?: string;
  /** Capa trasera opcional (ej. pelo largo que va detras del cuerpo) */
  backAssetUrl?: string;
}

export interface CharacterSelection {
  name: string;
  mood: string;
  items: Record<LayerCategory, string>;
  colors: {
    background: string;
    skin: string;
    hair: string;
    top: string;
    bottom: string;
    shoes: string;
    accessory: string;
    topDetail?: string;
    bottomDetail?: string;
    shoesDetail?: string;
    accessoryDetail?: string;
    lips?: string;
  };
}

export interface SavedCharacter {
  id: string;
  createdAt: string;
  selection: CharacterSelection;
}

export interface LookPreset {
  id: string;
  label: string;
  tagline: string;
  selection: CharacterSelection;
}

export type ExportFormat = 'avatar' | 'story' | 'print';

export type SceneTemplateId = 'solo' | 'selfie-julieta' | 'amigos' | 'cafe-julieta';

export type ScenarioId = 'escritorio' | 'balcon' | 'cafeteria' | 'parque' | 'atardecer' | 'lluvia';

export interface SceneTemplate {
  id: SceneTemplateId;
  label: string;
  description: string;
}

export interface ScenarioOption {
  id: ScenarioId;
  label: string;
  bgHex: string;
  accentHex: string;
  /** Ruta opcional a ilustracion de escenario real de Florencia (1080x1080) */
  assetUrl?: string;
}
