import { forwardRef } from 'react';
import {
  FRIEND_ONE_CHARACTER,
  FRIEND_TWO_CHARACTER,
  JULIETA_CHARACTER,
  SCENARIOS,
} from '../data/scenes';
import type { CharacterSelection, ScenarioId, SceneTemplateId } from '../types/character';
import { CharacterSvg } from './CharacterSvg';

interface SceneSvgProps {
  selection: CharacterSelection;
  sceneTemplate: SceneTemplateId;
  scenario: ScenarioId;
  className?: string;
}

const INK = '#352824';

export const SceneSvg = forwardRef<SVGSVGElement, SceneSvgProps>(function SceneSvg(
  { selection, sceneTemplate, scenario, className },
  ref
) {
  const scenarioMeta = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0];

  return (
    <svg
      ref={ref}
      viewBox="0 0 1080 1080"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Escena ${sceneTemplate} de ${selection.name || 'Mi personaje'}`}
    >
      {/* 1. ESCENARIO DE FONDO */}
      <g id="scene-background">
        <rect width="1080" height="1080" fill={scenarioMeta.bgHex} />
        {scenarioMeta.assetUrl ? (
          <image href={scenarioMeta.assetUrl} width="1080" height="1080" />
        ) : (
          <ScenarioIllustration id={scenario} accent={scenarioMeta.accentHex} />
        )}
      </g>

      {/* 2. COMPOSICION DE PERSONAJES SEGUN PLANTILLA */}
      {sceneTemplate === 'solo' && (
        <g id="scene-solo">
          <svg x="60" y="90" width="960" height="960" viewBox="0 0 1080 1080">
            <CharacterSvg selection={selection} transparentBackground />
          </svg>
        </g>
      )}

      {sceneTemplate === 'selfie-julieta' && (
        <g id="scene-selfie">
          {/* Julieta inclinada suavemente desde la izquierda */}
          <g transform="rotate(-6 340 650)">
            <svg x="-55" y="185" width="760" height="760" viewBox="0 0 1080 1080">
              <CharacterSvg selection={JULIETA_CHARACTER} transparentBackground />
            </svg>
          </g>
          {/* Tu personaje protagonista a la derecha */}
          <g transform="rotate(4 720 640)">
            <svg x="330" y="160" width="790" height="790" viewBox="0 0 1080 1080">
              <CharacterSvg selection={selection} transparentBackground />
            </svg>
          </g>
          {/* Marco tipo selfie / polaroid + stickers */}
          <g id="selfie-frame-overlay">
            <rect
              x="36"
              y="36"
              width="1008"
              height="1008"
              rx="28"
              fill="none"
              stroke="#fffdf9"
              strokeWidth="26"
            />
            <rect
              x="48"
              y="48"
              width="984"
              height="984"
              rx="20"
              fill="none"
              stroke={INK}
              strokeOpacity="0.16"
              strokeWidth="4"
            />
            {/* Sticker corazon arriba derecha */}
            <g transform="translate(885 110) rotate(12)">
              <circle cx="0" cy="0" r="52" fill="#fffdf9" stroke={INK} strokeWidth="6" />
              <path
                d="M0 20 C-26 2, -28 -20, -11 -22 C-2 -23, 0 -13, 0 -13 C0 -13, 2 -23, 11 -22 C28 -20, 26 2, 0 20 Z"
                fill="#d96b52"
                stroke={INK}
                strokeWidth="5"
              />
            </g>
            {/* Etiqueta Julieta */}
            <g transform="translate(115 100) rotate(-6)">
              <rect x="0" y="0" width="215" height="58" rx="29" fill="#fffdf9" stroke={INK} strokeWidth="5" />
              <text
                x="107"
                y="38"
                textAnchor="middle"
                fill={INK}
                fontFamily="Georgia, serif"
                fontSize="26"
                fontWeight="700"
              >
                Selfie + Julieta
              </text>
            </g>
          </g>
        </g>
      )}

      {sceneTemplate === 'amigos' && (
        <g id="scene-friends">
          {/* Amigos atras izquierda y derecha */}
          <svg x="-40" y="190" width="560" height="560" viewBox="0 0 1080 1080">
            <CharacterSvg selection={FRIEND_ONE_CHARACTER} transparentBackground />
          </svg>
          <svg x="560" y="195" width="560" height="560" viewBox="0 0 1080 1080">
            <CharacterSvg selection={FRIEND_TWO_CHARACTER} transparentBackground />
          </svg>
          {/* Julieta al frente izquierda */}
          <svg x="85" y="340" width="620" height="620" viewBox="0 0 1080 1080">
            <CharacterSvg selection={JULIETA_CHARACTER} transparentBackground />
          </svg>
          {/* Tu personaje al frente derecha */}
          <svg x="385" y="330" width="640" height="640" viewBox="0 0 1080 1080">
            <CharacterSvg selection={selection} transparentBackground />
          </svg>
          {/* Guirnalda superior de celebracion */}
          <g stroke={INK} strokeWidth="6" fill="none">
            <path d="M0 95 Q270 175 540 120 Q810 175 1080 95" />
            <polygon points="150,132 195,140 165,182" fill="#e2b14d" />
            <polygon points="340,144 385,138 368,184" fill="#d96b52" />
            <polygon points="695,138 740,144 712,184" fill="#88a487" />
            <polygon points="885,140 930,132 915,182" fill="#de8798" />
          </g>
        </g>
      )}

      {sceneTemplate === 'cafe-julieta' && (
        <g id="scene-cafe">
          {/* Julieta a la izquierda */}
          <svg x="10" y="185" width="660" height="660" viewBox="0 0 1080 1080">
            <CharacterSvg selection={JULIETA_CHARACTER} transparentBackground />
          </svg>
          {/* Tu personaje a la derecha */}
          <svg x="405" y="175" width="675" height="675" viewBox="0 0 1080 1080">
            <CharacterSvg selection={selection} transparentBackground />
          </svg>
          {/* Mesa de madera + tazas + agenda abierta */}
          <g id="cafe-table">
            <rect x="0" y="835" width="1080" height="245" fill="#d9b48f" stroke={INK} strokeWidth="10" />
            <line x1="0" y1="868" x2="1080" y2="868" stroke={INK} strokeOpacity="0.18" strokeWidth="6" />
            {/* Agenda abierta al centro */}
            <path
              d="M415 865 L535 850 L535 1010 L405 1022 Z"
              fill="#fffdf9"
              stroke={INK}
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path
              d="M665 865 L545 850 L545 1010 L675 1022 Z"
              fill="#fffdf9"
              stroke={INK}
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <line x1="435" y1="905" x2="515" y2="898" stroke={INK} strokeOpacity="0.3" strokeWidth="5" />
            <line x1="435" y1="935" x2="510" y2="928" stroke={INK} strokeOpacity="0.3" strokeWidth="5" />
            <line x1="565" y1="898" x2="645" y2="905" stroke={INK} strokeOpacity="0.3" strokeWidth="5" />
            <line x1="565" y1="928" x2="640" y2="935" stroke={INK} strokeOpacity="0.3" strokeWidth="5" />
            {/* Taza izquierda */}
            <rect x="195" y="875" width="98" height="84" rx="18" fill="#d96b52" stroke={INK} strokeWidth="8" />
            <path d="M293 896 C322 896, 322 938, 293 938" fill="none" stroke={INK} strokeWidth="8" />
            <path d="M225 852 Q235 828 225 808" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
            <path d="M258 850 Q268 826 258 806" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
            {/* Taza derecha */}
            <rect x="785" y="875" width="98" height="84" rx="18" fill="#88a487" stroke={INK} strokeWidth="8" />
            <path d="M785 896 C756 896, 756 938, 785 938" fill="none" stroke={INK} strokeWidth="8" />
            <path d="M820 852 Q830 828 820 808" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
            <path d="M852 850 Q862 826 852 806" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 3. DETALLE DE MOOD (estrellitas/destellos sutiles) */}
      <MoodAccents mood={selection.mood} accent={scenarioMeta.accentHex} />
    </svg>
  );
});

function ScenarioIllustration({ id, accent }: { id: ScenarioId; accent: string }) {
  if (id === 'cafeteria') {
    return (
      <g>
        {/* Toldo rayado superior */}
        {Array.from({ length: 9 }).map((_, idx) => (
          <path
            key={idx}
            d={`M${idx * 120} 0 H${(idx + 1) * 120} V110 Q${idx * 120 + 60} 150 ${idx * 120} 110 Z`}
            fill={idx % 2 === 0 ? accent : '#fff9f1'}
            fillOpacity={idx % 2 === 0 ? '0.28' : '0.7'}
          />
        ))}
        {/* Ventana calida de fondo */}
        <rect x="140" y="210" width="800" height="430" rx="36" fill="#fffdf8" fillOpacity="0.45" stroke={INK} strokeOpacity="0.14" strokeWidth="8" />
        <line x1="540" y1="210" x2="540" y2="640" stroke={INK} strokeOpacity="0.12" strokeWidth="8" />
      </g>
    );
  }

  if (id === 'parque') {
    return (
      <g>
        <circle cx="845" cy="185" r="88" fill="#f7cf78" fillOpacity="0.6" />
        {/* Nubes */}
        <g fill="#ffffff" fillOpacity="0.72">
          <ellipse cx="235" cy="195" rx="95" ry="42" />
          <ellipse cx="290" cy="175" rx="68" ry="38" />
          <ellipse cx="645" cy="245" rx="75" ry="32" />
        </g>
        {/* Colinas suaves */}
        <path d="M0 780 Q280 650 580 770 Q840 675 1080 760 L1080 1080 L0 1080 Z" fill="#9eb89b" fillOpacity="0.45" />
        <path d="M0 860 Q360 760 720 865 Q910 815 1080 860 L1080 1080 L0 1080 Z" fill="#82a37f" fillOpacity="0.4" />
      </g>
    );
  }

  if (id === 'atardecer') {
    return (
      <g>
        <rect width="1080" height="540" fill="#f5b8a8" fillOpacity="0.42" />
        <circle cx="540" cy="495" r="245" fill="#fbd793" fillOpacity="0.58" />
        <path d="M0 790 L140 790 L140 660 L270 660 L270 760 L410 760 L410 700 L560 700 L560 780 L760 780 L760 650 L920 650 L920 770 L1080 770 L1080 1080 L0 1080 Z" fill="#8f5f7a" fillOpacity="0.22" />
      </g>
    );
  }

  if (id === 'lluvia') {
    const drops = [
      [140, 180], [260, 120], [390, 240], [520, 150], [680, 210],
      [810, 130], [930, 260], [180, 420], [890, 430], [740, 360],
    ];
    return (
      <g>
        <rect x="80" y="80" width="920" height="920" rx="44" fill="#ffffff" fillOpacity="0.24" stroke={INK} strokeOpacity="0.14" strokeWidth="10" />
        <g stroke="#6c8da8" strokeOpacity="0.45" strokeWidth="7" strokeLinecap="round">
          {drops.map(([x, y], idx) => (
            <line key={idx} x1={x} y1={y} x2={x - 16} y2={y + 42} />
          ))}
        </g>
      </g>
    );
  }

  // Default: escritorio agenda
  const dots = [];
  for (let x = 90; x < 1080; x += 90) {
    for (let y = 90; y < 1080; y += 90) {
      dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={INK} fillOpacity="0.14" />);
    }
  }
  return (
    <g>
      {dots}
      {/* Cintas washi tape en las esquinas */}
      <rect x="-25" y="65" width="230" height="46" rx="6" transform="rotate(-24 90 88)" fill="#f3c8be" fillOpacity="0.8" />
      <rect x="875" y="65" width="230" height="46" rx="6" transform="rotate(24 990 88)" fill="#9eb39d" fillOpacity="0.7" />
    </g>
  );
}

function MoodAccents({ mood, accent }: { mood: string; accent: string }) {
  if (!mood) return null;
  return (
    <g fill={accent} fillOpacity="0.45">
      <path d="M120 290 L130 264 L140 290 L166 300 L140 310 L130 336 L120 310 L94 300 Z" />
      <path d="M948 310 L955 292 L962 310 L980 317 L962 324 L955 342 L948 324 L930 317 Z" />
    </g>
  );
}
