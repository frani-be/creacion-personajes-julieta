import { create } from 'zustand';
import {
  ACCESSORY_PALETTE,
  BACKGROUND_PALETTE,
  CATALOG_ITEMS,
  DEFAULT_SELECTION,
  HAIR_PALETTE,
  LOOK_PRESETS,
  MOOD_PHRASES,
  OUTFIT_PALETTE,
  SKIN_PALETTE,
} from '../data/catalog';
import type {
  CharacterSelection,
  LayerCategory,
  SavedCharacter,
  ScenarioId,
  SceneTemplateId,
} from '../types/character';

const STORAGE_KEY = 'julieta-personajes-gallery-v1';
const MAX_HISTORY = 30;

function loadGallery(): SavedCharacter[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedCharacter[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistGallery(gallery: SavedCharacter[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gallery));
  } catch {
    // Ignore storage quota errors
  }
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function cloneSelection(sel: CharacterSelection): CharacterSelection {
  return {
    name: sel.name,
    mood: sel.mood || MOOD_PHRASES[0],
    items: { ...sel.items },
    colors: { ...sel.colors },
  };
}

interface CharacterStore {
  selection: CharacterSelection;
  activeCategory: LayerCategory;
  sceneTemplate: SceneTemplateId;
  scenario: ScenarioId;
  past: CharacterSelection[];
  future: CharacterSelection[];
  savedCharacters: SavedCharacter[];
  setActiveCategory: (category: LayerCategory) => void;
  setSceneTemplate: (template: SceneTemplateId) => void;
  setScenario: (scenario: ScenarioId) => void;
  setItem: (category: LayerCategory, itemId: string) => void;
  setColor: (category: keyof CharacterSelection['colors'], hex: string) => void;
  setName: (name: string) => void;
  setMood: (mood: string) => void;
  applyPreset: (presetId: string) => void;
  randomize: () => void;
  reset: () => void;
  undo: () => void;
  redo: () => void;
  saveCurrent: () => void;
  loadSaved: (id: string) => void;
  deleteSaved: (id: string) => void;
}

export const useCharacterStore = create<CharacterStore>((set, get) => ({
  selection: cloneSelection(DEFAULT_SELECTION),
  activeCategory: 'hair',
  sceneTemplate: 'selfie-julieta',
  scenario: 'escritorio',
  past: [],
  future: [],
  savedCharacters: loadGallery(),

  setActiveCategory: (category) => set({ activeCategory: category }),
  setSceneTemplate: (sceneTemplate) => set({ sceneTemplate }),
  setScenario: (scenario) => set({ scenario }),

  setItem: (category, itemId) =>
    set((state) => {
      if (state.selection.items[category] === itemId) return state;
      const next = cloneSelection(state.selection);
      next.items[category] = itemId;
      return {
        selection: next,
        past: [...state.past.slice(-(MAX_HISTORY - 1)), cloneSelection(state.selection)],
        future: [],
      };
    }),

  setColor: (category, hex) =>
    set((state) => {
      if (state.selection.colors[category] === hex) return state;
      const next = cloneSelection(state.selection);
      next.colors[category] = hex;
      return {
        selection: next,
        past: [...state.past.slice(-(MAX_HISTORY - 1)), cloneSelection(state.selection)],
        future: [],
      };
    }),

  setName: (name) =>
    set((state) => ({
      selection: { ...state.selection, name },
    })),

  setMood: (mood) =>
    set((state) => ({
      selection: { ...state.selection, mood },
    })),

  applyPreset: (presetId) =>
    set((state) => {
      const preset = LOOK_PRESETS.find((p) => p.id === presetId);
      if (!preset) return state;
      return {
        selection: cloneSelection(preset.selection),
        past: [...state.past.slice(-(MAX_HISTORY - 1)), cloneSelection(state.selection)],
        future: [],
      };
    }),

  randomize: () =>
    set((state) => {
      const byCategory = (cat: LayerCategory) => CATALOG_ITEMS.filter((i) => i.category === cat);
      const next: CharacterSelection = {
        name: state.selection.name,
        mood: pickRandom(MOOD_PHRASES),
        items: {
          background: pickRandom(byCategory('background')).id,
          skin: pickRandom(byCategory('skin')).id,
          hair: pickRandom(byCategory('hair')).id,
          eyes: pickRandom(byCategory('eyes')).id,
          mouth: pickRandom(byCategory('mouth')).id,
          outfit: pickRandom(byCategory('outfit')).id,
          accessory: pickRandom(byCategory('accessory')).id,
        },
        colors: {
          background: pickRandom(BACKGROUND_PALETTE).hex,
          skin: pickRandom(SKIN_PALETTE).hex,
          hair: pickRandom(HAIR_PALETTE).hex,
          outfit: pickRandom(OUTFIT_PALETTE).hex,
          accessory: pickRandom(ACCESSORY_PALETTE).hex,
        },
      };
      return {
        selection: next,
        past: [...state.past.slice(-(MAX_HISTORY - 1)), cloneSelection(state.selection)],
        future: [],
      };
    }),

  reset: () =>
    set((state) => ({
      selection: cloneSelection(DEFAULT_SELECTION),
      past: [...state.past.slice(-(MAX_HISTORY - 1)), cloneSelection(state.selection)],
      future: [],
    })),

  undo: () =>
    set((state) => {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        selection: previous,
        past: state.past.slice(0, -1),
        future: [cloneSelection(state.selection), ...state.future],
      };
    }),

  redo: () =>
    set((state) => {
      if (state.future.length === 0) return state;
      const [next, ...rest] = state.future;
      return {
        selection: next,
        past: [...state.past, cloneSelection(state.selection)],
        future: rest,
      };
    }),

  saveCurrent: () => {
    const { selection, savedCharacters } = get();
    const entry: SavedCharacter = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      selection: cloneSelection({
        ...selection,
        name: selection.name.trim() || 'Personaje Julieta',
      }),
    };
    const updated = [entry, ...savedCharacters].slice(0, 12);
    persistGallery(updated);
    set({ savedCharacters: updated });
  },

  loadSaved: (id) =>
    set((state) => {
      const found = state.savedCharacters.find((c) => c.id === id);
      if (!found) return state;
      return {
        selection: cloneSelection(found.selection),
        past: [...state.past.slice(-(MAX_HISTORY - 1)), cloneSelection(state.selection)],
        future: [],
      };
    }),

  deleteSaved: (id) => {
    const updated = get().savedCharacters.filter((c) => c.id !== id);
    persistGallery(updated);
    set({ savedCharacters: updated });
  },
}));
