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
        <p className="inline-flex items-center gap-1.5 font-hand text-lg leading-none text-[#e3173a]">
          <Sparkles className="h-3.5 w-3.5 text-[#e3173a]" />
          Curaduría del día
        </p>
        <span className="text-xs text-[#5d5552]">Looks editados para inspirarte</span>
      </div>
      <div className="flex gap-2.5 no-scrollbar overflow-x-auto px-0.5 pt-0.5 pb-2">
        {LOOK_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => onApplyPreset(preset.id)}
            className="sticker-sm press group flex shrink-0 items-center gap-2.5 rounded-2xl bg-white px-2.5 py-2 text-left cursor-pointer"
          >
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border-2 border-[#1d1a1a] bg-[#fffdfa]">
              <CharacterSvg selection={preset.selection} className="h-full w-full" />
            </div>
            <div className="pr-1">
              <p className="text-xs font-semibold text-[#1d1a1a] group-hover:text-[#b80f2c]">
                {preset.label}
              </p>
              <p className="text-[11px] text-[#5d5552]">{preset.tagline}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
