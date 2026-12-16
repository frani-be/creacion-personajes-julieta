export type LayerCategory =
  | 'background'
  | 'skin'
  | 'hair'
  | 'eyes'
  | 'mouth'
  | 'outfit'
  | 'accessory';

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface CatalogItem {
  id: string;
  label: string;
  category: LayerCategory;
  /** Ruta a PNG/SVG transparente (1080x1080) en /assets/layers/... cuando se carguen ilustraciones reales */
  assetUrl?: string;
  /** Capa trasera opcional (por ejemplo, pelo largo detras del cuerpo) */
  backAssetUrl?: string;
  noneOption?: boolean;
}

export interface CategoryMeta {
  id: LayerCategory;
  label: string;
  supportsColor: boolean;
  palette?: ColorOption[];
}

export interface CharacterSelection {
  name: string;
  mood: string;
  items: Record<LayerCategory, string>;
  colors: {
    background: string;
    skin: string;
    hair: string;
    outfit: string;
    accessory: string;
  };
}

export interface LookPreset {
  id: string;
  label: string;
  tagline: string;
  selection: CharacterSelection;
}

export interface SavedCharacter {
  id: string;
  createdAt: string;
  selection: CharacterSelection;
}

export type ExportFormat = 'avatar' | 'story' | 'print';

export type SceneTemplateId = 'solo' | 'selfie-julieta' | 'amigos' | 'cafe-julieta';

export type ScenarioId = 'cafeteria' | 'parque' | 'escritorio' | 'atardecer' | 'lluvia';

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
  /** Ruta opcional a ilustración de escenario real de Florencia (1080x1080) */
  assetUrl?: string;
}
