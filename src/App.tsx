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

  const tabClass = (active: boolean) =>
    `press inline-flex min-h-10 items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-sm font-semibold cursor-pointer ${
      active
        ? 'border-[#1d1a1a] bg-[#e3173a] text-white shadow-[3px_3px_0_#1d1a1a]'
        : 'border-transparent text-[#1d1a1a] hover:bg-[#fde8eb]'
    }`;
  const iconButton =
    'sticker-sm press rounded-xl bg-white p-2.5 text-[#1d1a1a] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed';

  return (
    <div className="min-h-screen overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-6xl">
        <DoodleStar className="absolute -top-2 right-2 hidden h-10 w-10 rotate-12 text-[#e3173a] sm:block" />
        <DoodleStar className="absolute top-24 right-40 hidden h-6 w-6 -rotate-12 text-[#1d1a1a] lg:block" />

        <header className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-end gap-3">
              <span className="font-script -rotate-3 text-6xl leading-none text-[#e3173a] drop-shadow-[2px_2px_0_#1d1a1a] sm:text-7xl">
                Julieta
              </span>
              <div className="pb-1.5">
                <p className="font-hand text-xl leading-none text-[#1d1a1a]">Edición Moda</p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#5d5552] uppercase">
                  por Florencia Olivos
                </p>
              </div>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#1d1a1a] sm:text-4xl">
              Crea tu personaje y tu look
            </h1>
            <p className="sticker-sm relative mt-3 inline-block rounded-2xl rounded-bl-none bg-white px-3.5 py-1.5 font-hand text-lg leading-snug text-[#1d1a1a]">
              Hola, soy Julieta. ¿Armamos tu look y nos sacamos una foto?
            </p>
          </div>
          <nav className="sticker inline-flex self-start rounded-2xl p-1.5 lg:self-auto" aria-label="Pasos">
            <button type="button" onClick={() => setStudioMode('dress')} className={tabClass(studioMode === 'dress')}>
              <Palette className="h-4 w-4" />
              1. Armar el look
            </button>
            <button type="button" onClick={() => setStudioMode('scene')} className={tabClass(studioMode === 'scene')}>
              <Camera className="h-4 w-4" />
              2. Sesión de fotos
            </button>
          </nav>
        </header>

        <main className="grid grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
          {/* Columna izquierda: Agenda con lienzo y acciones */}
          <section className="flex min-w-0 flex-col gap-5">
            <div className="relative rounded-[26px] border-2 border-[#1d1a1a] bg-[#e3173a] py-3 pr-9 pl-10 shadow-[6px_6px_0_#1d1a1a]">
              {/* Espiral de la agenda */}
              <div className="absolute top-8 bottom-8 left-1.5 flex flex-col justify-between" aria-hidden="true">
                {Array.from({ length: 11 }).map((_, i) => (
                  <span key={i} className="block h-3 w-7 rounded-full border-[3px] border-[#1d1a1a] bg-[#fdf8f3]" />
                ))}
              </div>
              {/* Elástico negro */}
              <div className="absolute top-0 right-3 bottom-0 w-3.5 bg-[#1d1a1a]" aria-hidden="true" />

              <div className="mb-2 flex items-baseline justify-between gap-2 px-1">
                <span className="font-script text-3xl leading-none text-white">Mi personaje</span>
                <span className="truncate font-hand text-lg text-white/90">{selection.name || 'Mi look'}</span>
              </div>
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#1d1a1a] bg-white">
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
              </div>
              {selection.mood && (
                <p className="mt-2 text-center font-hand text-xl text-white">&ldquo;{selection.mood}&rdquo;</p>
              )}
            </div>

            <div className="sticker flex flex-col gap-4 rounded-3xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button type="button" onClick={undo} disabled={past.length === 0} title="Deshacer" aria-label="Deshacer" className={iconButton}>
                    <Undo2 className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={redo} disabled={future.length === 0} title="Rehacer" aria-label="Rehacer" className={iconButton}>
                    <Redo2 className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={reset} title="Reiniciar" aria-label="Reiniciar" className={iconButton}>
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={randomize}
                  className="sticker-sm press inline-flex items-center gap-2 rounded-xl bg-[#fde8eb] px-4 py-2.5 text-sm font-semibold text-[#b80f2c] cursor-pointer"
                >
                  <Shuffle className="h-4 w-4" />
                  Sorpréndeme
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={selection.name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={32}
                  placeholder="Tu nombre o el de tu look"
                  aria-label="Nombre de tu personaje"
                  className="min-w-0 flex-1 rounded-xl border-2 border-[#1d1a1a] bg-white px-3.5 py-2.5 font-hand text-lg leading-none text-[#1d1a1a] outline-none focus:ring-4 focus:ring-[#e3173a]/25"
                />
                <button
                  type="button"
                  onClick={saveCurrent}
                  className="sticker-sm press inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1d1a1a] cursor-pointer"
                >
                  <BookmarkPlus className="h-4 w-4" />
                  Al closet
                </button>
              </div>

              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 font-hand text-lg leading-none text-[#e3173a]">
                  <Sparkles className="h-4 w-4" />
                  Tu mood editorial
                </p>
                <div className="flex flex-wrap gap-2">
                  {MOOD_PHRASES.map((phrase) => {
                    const isActive = selection.mood === phrase;
                    return (
                      <button
                        key={phrase}
                        type="button"
                        onClick={() => setMood(phrase)}
                        className={`rounded-full border-2 px-3 py-1 font-hand text-base leading-tight transition cursor-pointer ${
                          isActive
                            ? 'border-[#1d1a1a] bg-[#e3173a] text-white shadow-[2px_2px_0_#1d1a1a]'
                            : 'border-[#ecd9d6] bg-white text-[#3d3735] hover:border-[#1d1a1a]'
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
                className="sticker-sm press inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e3173a] px-4 py-3.5 text-base font-bold text-white cursor-pointer"
              >
                <Share2 className="h-5 w-5" />
                Compartir mi look en Historia IG
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => handleExport('avatar')}
                  className="sticker-sm press inline-flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-[#1d1a1a] disabled:opacity-60 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Post 1:1
                </button>
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => handleExport('print')}
                  className="sticker-sm press inline-flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-[#1d1a1a] disabled:opacity-60 cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Postal 4:5
                </button>
              </div>
            </div>
          </section>

          {/* Columna derecha: Vestir o Armar escena */}
          <section className="sticker flex h-fit min-w-0 flex-col gap-5 rounded-3xl p-4 sm:p-6">
            {studioMode === 'dress' ? (
              <>
                <PresetBar onApplyPreset={applyPreset} />
                <hr className="border-t-2 border-dashed border-[#f3d3d7]" />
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

function DoodleStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 2 L24.5 14 L37 14.5 L27 22.5 L30.5 35 L20 28 L9.5 35 L13 22.5 L3 14.5 L15.5 14 Z"
        fill="currentColor"
        stroke="#1d1a1a"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default App;
