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
          <svg x="60" y="40" width="960" height="960" viewBox="0 0 1080 1080">
            <CharacterSvg selection={selection} transparentBackground />
          </svg>
        </g>
      )}

      {sceneTemplate === 'selfie-julieta' && (
        <g id="scene-selfie">
          {/* Julieta cuerpo completo a la izquierda */}
          <svg x="-30" y="135" width="760" height="760" viewBox="0 0 1080 1080">
            <CharacterSvg selection={JULIETA_CHARACTER} transparentBackground />
          </svg>
          {/* Tu personaje cuerpo completo a la derecha */}
          <svg x="350" y="135" width="760" height="760" viewBox="0 0 1080 1080">
            <CharacterSvg selection={selection} transparentBackground />
          </svg>
          {/* Marco tipo polaroid + stickers */}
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
            <g transform="translate(890 108) rotate(12)">
              <circle cx="0" cy="0" r="48" fill="#fffdf9" stroke={INK} strokeWidth="6" />
              <path
                d="M0 18 C-24 2, -26 -18, -10 -20 C-2 -21, 0 -12, 0 -12 C0 -12, 2 -21, 10 -20 C26 -18, 24 2, 0 18 Z"
                fill="#d96b52"
                stroke={INK}
                strokeWidth="5"
              />
            </g>
            {/* Etiqueta Julieta */}
            <g transform="translate(105 96) rotate(-5)">
              <rect x="0" y="0" width="215" height="56" rx="28" fill="#fffdf9" stroke={INK} strokeWidth="5" />
              <text
                x="107"
                y="36"
                textAnchor="middle"
                fill={INK}
                fontFamily="Georgia, serif"
                fontSize="25"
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
          {/* Grupo completo de cuerpo entero: Sofi, Julieta, Tu personaje, Mateo */}
          <svg x="-90" y="255" width="560" height="560" viewBox="0 0 1080 1080">
            <CharacterSvg selection={FRIEND_ONE_CHARACTER} transparentBackground />
          </svg>
          <svg x="610" y="255" width="560" height="560" viewBox="0 0 1080 1080">
            <CharacterSvg selection={FRIEND_TWO_CHARACTER} transparentBackground />
          </svg>
          <svg x="95" y="305" width="600" height="600" viewBox="0 0 1080 1080">
            <CharacterSvg selection={JULIETA_CHARACTER} transparentBackground />
          </svg>
          <svg x="385" y="305" width="600" height="600" viewBox="0 0 1080 1080">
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
          <svg x="-10" y="130" width="700" height="700" viewBox="0 0 1080 1080">
            <CharacterSvg selection={JULIETA_CHARACTER} transparentBackground />
          </svg>
          {/* Tu personaje a la derecha */}
          <svg x="390" y="130" width="700" height="700" viewBox="0 0 1080 1080">
            <CharacterSvg selection={selection} transparentBackground />
          </svg>
          {/* Mesita baja de cafe al centro para que se vean los outfits */}
          <g id="cafe-table">
            <rect x="330" y="838" width="420" height="34" rx="14" fill="#d9b48f" stroke={INK} strokeWidth="8" />
            <rect x="368" y="872" width="22" height="120" rx="8" fill="#c79b71" stroke={INK} strokeWidth="8" />
            <rect x="690" y="872" width="22" height="120" rx="8" fill="#c79b71" stroke={INK} strokeWidth="8" />
            {/* Agenda abierta */}
            <path d="M475 796 L540 788 L540 842 L470 846 Z" fill="#fffdf9" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
            <path d="M605 796 L540 788 L540 842 L610 846 Z" fill="#fffdf9" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
            {/* Tazas */}
            <rect x="380" y="790" width="54" height="48" rx="12" fill="#d96b52" stroke={INK} strokeWidth="7" />
            <rect x="646" y="790" width="54" height="48" rx="12" fill="#88a487" stroke={INK} strokeWidth="7" />
          </g>
        </g>
      )}

      {/* 3. DETALLE DE MOOD */}
      <MoodAccents mood={selection.mood} accent={scenarioMeta.accentHex} />
    </svg>
  );
});

function ScenarioIllustration({ id, accent }: { id: ScenarioId; accent: string }) {
  if (id === 'cafeteria') {
    return (
      <g>
        {Array.from({ length: 9 }).map((_, idx) => (
          <path
            key={idx}
            d={`M${idx * 120} 0 H${(idx + 1) * 120} V110 Q${idx * 120 + 60} 150 ${idx * 120} 110 Z`}
            fill={idx % 2 === 0 ? accent : '#fff9f1'}
            fillOpacity={idx % 2 === 0 ? '0.28' : '0.7'}
          />
        ))}
        <rect x="140" y="210" width="800" height="430" rx="36" fill="#fffdf8" fillOpacity="0.45" stroke={INK} strokeOpacity="0.14" strokeWidth="8" />
        <line x1="540" y1="210" x2="540" y2="640" stroke={INK} strokeOpacity="0.12" strokeWidth="8" />
      </g>
    );
  }

  if (id === 'parque') {
    return (
      <g>
        <circle cx="845" cy="185" r="88" fill="#f7cf78" fillOpacity="0.6" />
        <g fill="#ffffff" fillOpacity="0.72">
          <ellipse cx="235" cy="195" rx="95" ry="42" />
          <ellipse cx="290" cy="175" rx="68" ry="38" />
          <ellipse cx="645" cy="245" rx="75" ry="32" />
        </g>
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

  const dots = [];
  for (let x = 90; x < 1080; x += 90) {
    for (let y = 90; y < 1080; y += 90) {
      dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={INK} fillOpacity="0.14" />);
    }
  }
  return (
    <g>
      {dots}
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
