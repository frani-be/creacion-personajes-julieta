import { Sparkles } from 'lucide-react';
import { LOOK_PRESETS } from '../data/catalog';
import { CharacterSvg } from './CharacterSvg';

interface PresetBarProps {
  onApplyPreset: (presetId: string) => void;
}

export function PresetBar({ onApplyPreset }: PresetBarProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#d96b52]" />
          Curaduría del día
        </p>
        <span className="text-xs text-[#8a786e]">Looks editados para inspirarte</span>
      </div>
      <div className="flex gap-2.5 overflow-x-auto pb-1">
        {LOOK_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => onApplyPreset(preset.id)}
            className="group flex shrink-0 items-center gap-2.5 rounded-2xl border border-[#e9dfd2] bg-[#fbf7f1] px-2.5 py-2 text-left transition hover:border-[#d96b52] hover:bg-[#fdf2ee] cursor-pointer"
          >
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#e5d9ca] bg-[#fffdf9]">
              <CharacterSvg selection={preset.selection} className="h-full w-full" />
            </div>
            <div className="pr-1">
              <p className="text-xs font-semibold text-[#2f2622] group-hover:text-[#b54c35]">
                {preset.label}
              </p>
              <p className="text-[11px] text-[#7a6a61]">{preset.tagline}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
