import { SCENARIOS, SCENE_TEMPLATES } from '../data/scenes';
import type { CharacterSelection, ScenarioId, SceneTemplateId } from '../types/character';
import { SceneSvg } from './SceneSvg';

interface ScenePickerProps {
  selection: CharacterSelection;
  sceneTemplate: SceneTemplateId;
  scenario: ScenarioId;
  onSelectTemplate: (template: SceneTemplateId) => void;
  onSelectScenario: (scenario: ScenarioId) => void;
}

export function ScenePicker({
  selection,
  sceneTemplate,
  scenario,
  onSelectTemplate,
  onSelectScenario,
}: ScenePickerProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2.5 font-hand text-lg leading-none text-[#e3173a]">
          Encuadre editorial
        </p>
        <div className="grid grid-cols-2 gap-3">
          {SCENE_TEMPLATES.map((tpl) => {
            const isSelected = tpl.id === sceneTemplate;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onSelectTemplate(tpl.id)}
                className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-2.5 text-center transition cursor-pointer ${
                  isSelected
                    ? 'border-[#1d1a1a] bg-[#fde8eb] shadow-[4px_4px_0_#e3173a]'
                    : 'border-[#ecd9d6] bg-[#fffdfa] hover:border-[#1d1a1a] hover:bg-[#fdf0f1]'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#ecd9d6] bg-[#fffdfa]">
                  <SceneSvg
                    selection={selection}
                    sceneTemplate={tpl.id}
                    scenario={scenario}
                    className="h-full w-full"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1d1a1a]">{tpl.label}</p>
                  <p className="mt-0.5 text-[11px] text-[#5d5552]">{tpl.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2.5 font-hand text-lg leading-none text-[#e3173a]">
          Escenario
        </p>
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((sc) => {
            const isSelected = sc.id === scenario;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => onSelectScenario(sc.id)}
                className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? 'border-[#1d1a1a] bg-[#e3173a] text-white shadow-[2px_2px_0_#1d1a1a]'
                    : 'border-[#ecd9d6] bg-[#fffdfa] text-[#1d1a1a] hover:border-[#1d1a1a] hover:bg-[#fdf0f1]'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: sc.bgHex }}
                />
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
