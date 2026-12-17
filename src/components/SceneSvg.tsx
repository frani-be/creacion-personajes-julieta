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

const INK = '#1d1a1a';
const RED = '#e3173a';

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
          <CharacterTag x={350} y={842} label="Julieta" />
          <CharacterTag x={730} y={842} label={playerName(selection.name)} player />
          {/* Marco tipo polaroid + stickers */}
          <g id="selfie-frame-overlay">
            <rect
              x="36"
              y="36"
              width="1008"
              height="1008"
              rx="28"
              fill="none"
              stroke="#fffdfa"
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
              <circle cx="0" cy="0" r="48" fill="#fffdfa" stroke={INK} strokeWidth="6" />
              <path
                d="M0 18 C-24 2, -26 -18, -10 -20 C-2 -21, 0 -12, 0 -12 C0 -12, 2 -21, 10 -20 C26 -18, 24 2, 0 18 Z"
                fill={RED}
                stroke={INK}
                strokeWidth="5"
              />
            </g>
            {/* Cinta washi roja */}
            <rect x="90" y="60" width="240" height="54" rx="4" transform="rotate(-8 210 87)" fill={RED} fillOpacity="0.9" stroke={INK} strokeWidth="4" />
            <Star x={190} y={960} r={30} fill={RED} rotate={-10} />
          </g>
        </g>
      )}

      {sceneTemplate === 'amigos' && (
        <g id="scene-friends">
          {/* Grupo completo de cuerpo entero: Ale, Max, Julieta y tu personaje */}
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
          <CharacterTag x={190} y={774} label="Ale" />
          <CharacterTag x={890} y={774} label="Max" />
          <CharacterTag x={395} y={860} label="Julieta" />
          <CharacterTag x={685} y={860} label={playerName(selection.name)} player />
          {/* Guirnalda superior de celebracion */}
          <g stroke={INK} strokeWidth="6" fill="none">
            <path d="M0 95 Q270 175 540 120 Q810 175 1080 95" />
            <polygon points="150,132 195,140 165,182" fill={RED} />
            <polygon points="340,144 385,138 368,184" fill="#fffdfa" />
            <polygon points="520,128 560,128 540,172" fill={INK} />
            <polygon points="695,138 740,144 712,184" fill="#f39bb0" />
            <polygon points="885,140 930,132 915,182" fill={RED} />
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
          <CharacterTag x={340} y={1000} label="Julieta" />
          <CharacterTag x={740} y={1000} label={playerName(selection.name)} player />
          {/* Mesita baja de cafe al centro para que se vean los outfits */}
          <g id="cafe-table">
            <rect x="330" y="838" width="420" height="34" rx="14" fill={INK} stroke={INK} strokeWidth="8" />
            <rect x="368" y="872" width="22" height="120" rx="8" fill={INK} stroke={INK} strokeWidth="8" />
            <rect x="690" y="872" width="22" height="120" rx="8" fill={INK} stroke={INK} strokeWidth="8" />
            {/* Agenda abierta */}
            <path d="M475 796 L540 788 L540 842 L470 846 Z" fill="#fffdfa" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
            <path d="M605 796 L540 788 L540 842 L610 846 Z" fill="#fffdfa" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
            {/* Tazas */}
            <rect x="380" y="790" width="54" height="48" rx="12" fill={RED} stroke={INK} strokeWidth="7" />
            <rect x="646" y="790" width="54" height="48" rx="12" fill="#fffdfa" stroke={INK} strokeWidth="7" />
            <circle cx="662" cy="806" r="5" fill={RED} />
            <circle cx="684" cy="822" r="5" fill={RED} />
          </g>
        </g>
      )}

      {/* 3. DETALLE DE MOOD */}
      <MoodAccents mood={selection.mood} accent={scenarioMeta.accentHex} />
    </svg>
  );
});

function playerName(name: string) {
  return name.trim().slice(0, 14) || 'Yo';
}

function CharacterTag({ x, y, label, player = false }: { x: number; y: number; label: string; player?: boolean }) {
  const width = Math.max(84, label.length * 15 + 30);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-width / 2}
        y={0}
        width={width}
        height="38"
        rx="14"
        fill={player ? RED : '#fffdfa'}
        stroke={INK}
        strokeWidth="4"
      />
      <text
        x="0"
        y="26"
        textAnchor="middle"
        fill={player ? '#ffffff' : INK}
        fontFamily="'DM Sans', Arial, sans-serif"
        fontSize="26"
        fontWeight="700"
      >
        {label}
      </text>
    </g>
  );
}

function Star({ x, y, r, fill, rotate = 0 }: { x: number; y: number; r: number; fill: string; rotate?: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    return `${(x + Math.cos(a) * rad).toFixed(1)},${(y + Math.sin(a) * rad).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} transform={`rotate(${rotate} ${x} ${y})`} stroke={INK} strokeWidth="4" strokeLinejoin="round" />;
}

function Blossom({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse key={deg} cx="0" cy={-r * 0.8} rx={r * 0.55} ry={r * 0.8} fill="#fde7ec" stroke={INK} strokeWidth="3" transform={`rotate(${deg})`} />
      ))}
      <circle r={r * 0.32} fill={RED} />
    </g>
  );
}

function ScenarioIllustration({ id, accent }: { id: ScenarioId; accent: string }) {
  if (id === 'balcon') {
    const bulbs = Array.from({ length: 11 }, (_, i) => {
      const x = 40 + i * 100;
      const y = 150 + Math.sin((i / 10) * Math.PI) * 70;
      return [x, y];
    });
    return (
      <g>
        <circle cx="860" cy="250" r="70" fill="#f6e7b5" />
        <circle cx="888" cy="236" r="62" fill="#263566" />
        {[[180, 300], [420, 260], [700, 330], [960, 420], [110, 520], [560, 430]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#f6e7b5" />
        ))}
        <path d="M0 140 Q540 290 1080 140" fill="none" stroke="#0f1630" strokeWidth="5" />
        {bulbs.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y + 18} r="24" fill={accent} fillOpacity="0.25" />
            <ellipse cx={x} cy={y + 18} rx="11" ry="14" fill={accent} stroke="#0f1630" strokeWidth="4" />
          </g>
        ))}
        <rect x="0" y="880" width="1080" height="200" fill="#1a2550" />
        <g stroke="#0f1630" strokeWidth="8">
          <line x1="0" y1="880" x2="1080" y2="880" />
          {Array.from({ length: 13 }, (_, i) => (
            <line key={i} x1={i * 90} y1="880" x2={i * 90} y2="1080" />
          ))}
        </g>
        <path d="M70 880 L90 800 L170 800 L190 880 Z" fill={RED} stroke={INK} strokeWidth="6" />
        <path d="M130 800 C90 720, 70 680, 100 640 M130 800 C150 720, 190 690, 170 650" fill="none" stroke="#5f8a62" strokeWidth="8" strokeLinecap="round" />
        <path d="M890 880 L905 815 L985 815 L1000 880 Z" fill="#fffdfa" stroke={INK} strokeWidth="6" />
        <circle cx="945" cy="780" r="42" fill="#5f8a62" stroke={INK} strokeWidth="6" />
      </g>
    );
  }

  if (id === 'escritorio') {
    const lines = [];
    for (let i = 54; i < 1080; i += 54) {
      lines.push(
        <line key={`v-${i}`} x1={i} y1={0} x2={i} y2={1080} stroke={RED} strokeOpacity="0.16" strokeWidth="2.5" />,
        <line key={`h-${i}`} x1={0} y1={i} x2={1080} y2={i} stroke={RED} strokeOpacity="0.16" strokeWidth="2.5" />
      );
    }
    return (
      <g>
        {lines}
        <rect x="-25" y="65" width="230" height="46" rx="4" transform="rotate(-24 90 88)" fill={RED} fillOpacity="0.85" />
        <rect x="875" y="65" width="230" height="46" rx="4" transform="rotate(24 990 88)" fill="#f39bb0" fillOpacity="0.9" />
        <Star x={120} y={420} r={30} fill={RED} rotate={-12} />
        <Star x={960} y={360} r={24} fill="#fffdfa" rotate={14} />
        <Star x={940} y={760} r={30} fill={RED} rotate={8} />
      </g>
    );
  }

  if (id === 'cafeteria') {
    return (
      <g>
        {Array.from({ length: 9 }).map((_, idx) => (
          <path
            key={idx}
            d={`M${idx * 120} 0 H${(idx + 1) * 120} V110 Q${idx * 120 + 60} 150 ${idx * 120} 110 Z`}
            fill={idx % 2 === 0 ? accent : '#fffdfa'}
            stroke={INK}
            strokeWidth="5"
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
        <path d="M-20 120 C200 160, 330 90, 520 140 C640 170, 760 110, 1100 60" fill="none" stroke="#3a2b2b" strokeWidth="22" strokeLinecap="round" />
        <path d="M300 125 C330 200, 300 260, 340 300 M760 120 C800 180, 860 200, 900 260" fill="none" stroke="#3a2b2b" strokeWidth="12" strokeLinecap="round" />
        {[[80, 130, 26], [190, 160, 22], [270, 110, 28], [340, 300, 24], [420, 150, 22], [560, 160, 28], [680, 130, 22], [790, 170, 26], [900, 260, 26], [960, 80, 24], [1030, 140, 22], [140, 70, 18]].map(([x, y, r], i) => (
          <Blossom key={i} x={x} y={y} r={r} />
        ))}
        <path d="M0 860 Q360 780 720 865 Q910 820 1080 860 L1080 1080 L0 1080 Z" fill="#b9d3a8" stroke={INK} strokeWidth="5" />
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
