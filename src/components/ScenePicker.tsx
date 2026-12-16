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
        <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
          Tipo de foto / escena
        </p>
        <div className="grid grid-cols-2 gap-3">
          {SCENE_TEMPLATES.map((tpl) => {
            const isSelected = tpl.id === sceneTemplate;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onSelectTemplate(tpl.id)}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-2.5 text-center transition cursor-pointer ${
                  isSelected
                    ? 'border-[#d96b52] bg-[#fdf2ee] shadow-xs ring-1 ring-[#d96b52]'
                    : 'border-[#e9dfd2] bg-[#fffdf9] hover:border-[#d4c3b0] hover:bg-[#faf4ea]'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#eee5d9] bg-[#fbf7f1]">
                  <SceneSvg
                    selection={selection}
                    sceneTemplate={tpl.id}
                    scenario={scenario}
                    className="h-full w-full"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#2f2622]">{tpl.label}</p>
                  <p className="mt-0.5 text-[11px] text-[#7a6a61]">{tpl.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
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
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? 'border-[#d96b52] bg-[#d96b52] text-white shadow-xs'
                    : 'border-[#e9dfd2] bg-[#fbf7f1] text-[#3b2f29] hover:border-[#d4c3b0] hover:bg-[#f5ece0]'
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
