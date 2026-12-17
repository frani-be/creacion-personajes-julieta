import { create } from 'zustand';
import {
  ACCESSORY_PALETTE,
  BACKGROUND_PALETTE,
  BOTTOM_PALETTE,
  CATALOG_ITEMS,
  DEFAULT_SELECTION,
  DETAIL_PALETTE,
  HAIR_PALETTE,
  LIPS_PALETTE,
  LOOK_PRESETS,
  MOOD_PHRASES,
  SHOES_PALETTE,
  SKIN_PALETTE,
  TOP_PALETTE,
} from '../data/catalog';
import type {
  CharacterSelection,
  LayerCategory,
  SavedCharacter,
  ScenarioId,
  SceneTemplateId,
} from '../types/character';

const STORAGE_KEY = 'julieta-personajes-gallery-v2';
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
  activeCategory: 'top',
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
      const byCat = (cat: LayerCategory) => CATALOG_ITEMS.filter((i) => i.category === cat);
      const next: CharacterSelection = {
        name: state.selection.name,
        mood: pickRandom(MOOD_PHRASES),
        items: {
          top: pickRandom(byCat('top')).id,
          bottom: pickRandom(byCat('bottom')).id,
          shoes: pickRandom(byCat('shoes')).id,
          accessory: pickRandom(byCat('accessory')).id,
          hair: pickRandom(byCat('hair')).id,
          eyes: pickRandom(byCat('eyes')).id,
          mouth: pickRandom(byCat('mouth')).id,
          skin: pickRandom(byCat('skin')).id,
          background: pickRandom(byCat('background')).id,
        },
        colors: {
          background: pickRandom(BACKGROUND_PALETTE).hex,
          skin: pickRandom(SKIN_PALETTE).hex,
          hair: pickRandom(HAIR_PALETTE).hex,
          top: pickRandom(TOP_PALETTE).hex,
          bottom: pickRandom(BOTTOM_PALETTE).hex,
          shoes: pickRandom(SHOES_PALETTE).hex,
          accessory: pickRandom(ACCESSORY_PALETTE).hex,
          topDetail: pickRandom(DETAIL_PALETTE).hex,
          bottomDetail: pickRandom(DETAIL_PALETTE).hex,
          shoesDetail: pickRandom(DETAIL_PALETTE).hex,
          accessoryDetail: pickRandom(DETAIL_PALETTE).hex,
          lips: pickRandom(LIPS_PALETTE).hex,
        },
      };
      for (const [detailKey, mainKey] of [
        ['topDetail', 'top'],
        ['bottomDetail', 'bottom'],
        ['shoesDetail', 'shoes'],
        ['accessoryDetail', 'accessory'],
      ] as const) {
        if (next.colors[detailKey] === next.colors[mainKey]) {
          next.colors[detailKey] = pickRandom(DETAIL_PALETTE).hex;
        }
      }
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
        selection: cloneSelection(previous),
        past: state.past.slice(0, -1),
        future: [cloneSelection(state.selection), ...state.future].slice(0, MAX_HISTORY),
      };
    }),

  redo: () =>
    set((state) => {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        selection: cloneSelection(next),
        past: [...state.past, cloneSelection(state.selection)].slice(-MAX_HISTORY),
        future: state.future.slice(1),
      };
    }),

  saveCurrent: () => {
    const state = get();
    const entry: SavedCharacter = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      selection: cloneSelection(state.selection),
    };
    const updated = [entry, ...state.savedCharacters].slice(0, 12);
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

  deleteSaved: (id) =>
    set((state) => {
      const updated = state.savedCharacters.filter((c) => c.id !== id);
      persistGallery(updated);
      return { savedCharacters: updated };
    }),
}));
