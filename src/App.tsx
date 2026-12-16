import { useRef, useState } from 'react';
import {
  BookmarkPlus,
  Camera,
  Download,
  Palette,
  Printer,
  Redo2,
  RotateCcw,
  Share2,
  Shuffle,
  Sparkles,
  Undo2,
} from 'lucide-react';
import { CategoryTabs } from './components/CategoryTabs';
import { CharacterSvg } from './components/CharacterSvg';
import { ItemPicker } from './components/ItemPicker';
import { PresetBar } from './components/PresetBar';
import { SavedGallery } from './components/SavedGallery';
import { ScenePicker } from './components/ScenePicker';
import { SceneSvg } from './components/SceneSvg';
import { ShareModal } from './components/ShareModal';
import { MOOD_PHRASES } from './data/catalog';
import { SCENARIOS } from './data/scenes';
import { useCharacterStore } from './store/useCharacterStore';
import type { ExportFormat } from './types/character';
import { exportCharacterPng } from './utils/exportPng';

export function App() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [studioMode, setStudioMode] = useState<'dress' | 'scene'>('dress');
  const [isExporting, setIsExporting] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const {
    selection,
    activeCategory,
    sceneTemplate,
    scenario,
    past,
    future,
    savedCharacters,
    setActiveCategory,
    setSceneTemplate,
    setScenario,
    setItem,
    setColor,
    setName,
    setMood,
    applyPreset,
    randomize,
    reset,
    undo,
    redo,
    saveCurrent,
    loadSaved,
    deleteSaved,
  } = useCharacterStore();

  const activeBackgroundHex =
    studioMode === 'scene'
      ? (SCENARIOS.find((s) => s.id === scenario)?.bgHex ?? selection.colors.background)
      : selection.colors.background;

  const handleExport = async (format: ExportFormat) => {
    if (!svgRef.current || isExporting) return;
    setIsExporting(true);
    try {
      await exportCharacterPng(
        svgRef.current,
        selection.name,
        selection.mood,
        format,
        activeBackgroundHex
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full border border-[#eadcc9] bg-[#fffdf9] px-3 py-1 text-xs font-medium text-[#8a5d4b]">
              <Sparkles className="h-3.5 w-3.5 text-[#d96b52]" />
              Universo Julieta · Florencia Olivos
            </p>
            <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#2f2622] sm:text-3xl">
              Arma tu propio personaje
            </h1>
          </div>
          <div className="inline-flex rounded-2xl border border-[#e9dfd2] bg-[#fffdf9] p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setStudioMode('dress')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                studioMode === 'dress'
                  ? 'bg-[#d96b52] text-white shadow-xs'
                  : 'text-[#52433c] hover:bg-[#f6efe4]'
              }`}
            >
              <Palette className="h-3.5 w-3.5" />
              1. Vestir personaje
            </button>
            <button
              type="button"
              onClick={() => setStudioMode('scene')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                studioMode === 'scene'
                  ? 'bg-[#d96b52] text-white shadow-xs'
                  : 'text-[#52433c] hover:bg-[#f6efe4]'
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              2. Foto con Julieta y amigos
            </button>
          </div>
        </header>

        <main className="grid gap-6 lg:grid-cols-[minmax(0,440px)_1fr]">
          {/* Columna izquierda: Lienzo y acciones */}
          <section className="flex flex-col gap-4 rounded-3xl border border-[#e9dfd2] bg-[#fffdf9] p-4 shadow-xs sm:p-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#eadfce] bg-[#f8efe2] shadow-inner">
              {studioMode === 'scene' ? (
                <SceneSvg
                  ref={svgRef}
                  selection={selection}
                  sceneTemplate={sceneTemplate}
                  scenario={scenario}
                  className="block h-auto w-full"
                />
              ) : (
                <CharacterSvg ref={svgRef} selection={selection} className="block h-auto w-full" />
              )}
              {selection.mood && (
                <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex justify-center">
                  <span className="rounded-full border border-[#e7dac8] bg-[#fffdf9]/90 px-3.5 py-1 font-display text-xs italic text-[#5b463d] shadow-xs backdrop-blur-xs">
                    &ldquo;{selection.mood}&rdquo;
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={undo}
                  disabled={past.length === 0}
                  title="Deshacer"
                  aria-label="Deshacer"
                  className="rounded-xl border border-[#e9dfd2] bg-[#fbf7f1] p-2.5 text-[#3b2f29] transition hover:bg-[#f2e8da] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Undo2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={redo}
                  disabled={future.length === 0}
                  title="Rehacer"
                  aria-label="Rehacer"
                  className="rounded-xl border border-[#e9dfd2] bg-[#fbf7f1] p-2.5 text-[#3b2f29] transition hover:bg-[#f2e8da] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Redo2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={reset}
                  title="Reiniciar"
                  aria-label="Reiniciar"
                  className="rounded-xl border border-[#e9dfd2] bg-[#fbf7f1] p-2.5 text-[#3b2f29] transition hover:bg-[#f2e8da] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={randomize}
                className="inline-flex items-center gap-2 rounded-xl border border-[#e4cfc0] bg-[#fdf2ee] px-4 py-2.5 text-sm font-medium text-[#b54c35] transition hover:bg-[#fae4dc] cursor-pointer"
              >
                <Shuffle className="h-4 w-4" />
                Sorprendeme
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={selection.name}
                onChange={(e) => setName(e.target.value)}
                maxLength={32}
                placeholder="Nombre de tu personaje"
                aria-label="Nombre de tu personaje"
                className="min-w-0 flex-1 rounded-xl border border-[#e5d9ca] bg-[#fbf7f1] px-3.5 py-2.5 text-sm text-[#2f2622] outline-none focus:border-[#d96b52] focus:ring-2 focus:ring-[#d96b52]/20"
              />
              <button
                type="button"
                onClick={saveCurrent}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#e5d9ca] bg-[#fffdf9] px-3.5 py-2.5 text-sm font-medium text-[#3b2f29] transition hover:bg-[#f5ede2] cursor-pointer"
              >
                <BookmarkPlus className="h-4 w-4" />
                Guardar
              </button>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
                Frase de tu diario
              </p>
              <div className="flex flex-wrap gap-1.5">
                {MOOD_PHRASES.map((phrase) => {
                  const isActive = selection.mood === phrase;
                  return (
                    <button
                      key={phrase}
                      type="button"
                      onClick={() => setMood(phrase)}
                      className={`rounded-full border px-3 py-1 text-xs transition cursor-pointer ${
                        isActive
                          ? 'border-[#d96b52] bg-[#fdf2ee] font-medium text-[#b54c35]'
                          : 'border-[#e9dfd2] bg-[#fbf7f1] text-[#6e5f57] hover:border-[#d4c3b0]'
                      }`}
                    >
                      {phrase}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d96b52] to-[#c94e6b] px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:opacity-95 cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              Compartir en RRSS (Historia IG)
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={isExporting}
                onClick={() => handleExport('avatar')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d96b52] bg-[#fffdf9] px-4 py-2.5 text-sm font-semibold text-[#c5553c] transition hover:bg-[#fdf2ee] disabled:opacity-60 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                PNG (1:1)
              </button>
              <button
                type="button"
                disabled={isExporting}
                onClick={() => handleExport('print')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5d9ca] bg-[#fbf7f1] px-4 py-2.5 text-sm font-semibold text-[#52433c] transition hover:bg-[#f2e8da] disabled:opacity-60 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                Postal (4:5)
              </button>
            </div>
          </section>

          {/* Columna derecha: Vestir o Armar escena */}
          <section className="flex flex-col gap-5 rounded-3xl border border-[#e9dfd2] bg-[#fffdf9] p-4 shadow-xs sm:p-6">
            {studioMode === 'dress' ? (
              <>
                <PresetBar onApplyPreset={applyPreset} />
                <hr className="border-[#efe6da]" />
                <CategoryTabs active={activeCategory} onSelect={setActiveCategory} />
                <ItemPicker
                  category={activeCategory}
                  selection={selection}
                  onSelectItem={setItem}
                  onSelectColor={setColor}
                />
              </>
            ) : (
              <ScenePicker
                selection={selection}
                sceneTemplate={sceneTemplate}
                scenario={scenario}
                onSelectTemplate={setSceneTemplate}
                onSelectScenario={setScenario}
              />
            )}
          </section>
        </main>

        <SavedGallery
          characters={savedCharacters}
          onLoad={loadSaved}
          onDelete={deleteSaved}
        />
      </div>

      <ShareModal
        open={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        svgRef={svgRef}
        characterName={selection.name}
        moodPhrase={selection.mood}
        backgroundHex={activeBackgroundHex}
      />
    </div>
  );
}

export default App;
