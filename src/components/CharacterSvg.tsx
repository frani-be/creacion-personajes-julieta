import { forwardRef, useId } from 'react';
import { CATALOG_ITEMS } from '../data/catalog';
import type { CharacterSelection } from '../types/character';

interface CharacterSvgProps {
  selection: CharacterSelection;
  className?: string;
  transparentBackground?: boolean;
}

const INK = '#352824';

function findItem(id: string) {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export const CharacterSvg = forwardRef<SVGSVGElement, CharacterSvgProps>(
  function CharacterSvg({ selection, className, transparentBackground = false }, ref) {
    const { items, colors } = selection;
    const bgItem = findItem(items.background);
    const hairItem = findItem(items.hair);
    const eyesItem = findItem(items.eyes);
    const mouthItem = findItem(items.mouth);
    const skinItem = findItem(items.skin);
    const outfitItem = findItem(items.outfit);
    const accItem = findItem(items.accessory);

    return (
      <svg
        ref={ref}
        viewBox="0 0 1080 1080"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={`Personaje ${selection.name || 'Julieta'}`}
      >
        {/* 1. CAPA FONDO */}
        {!transparentBackground && (
          <g id="layer-background">
            <rect width="1080" height="1080" fill={colors.background} />
            {bgItem?.assetUrl ? (
              <image href={bgItem.assetUrl} width="1080" height="1080" />
            ) : (
              <BackgroundPlaceholder id={items.background} />
            )}
          </g>
        )}

        {/* 2. CAPA PELO TRASERO */}
        <g id="layer-hair-back">
          {hairItem?.backAssetUrl ? (
            <image href={hairItem.backAssetUrl} width="1080" height="1080" />
          ) : (
            <HairBackPlaceholder id={items.hair} color={colors.hair} />
          )}
        </g>

        {/* 3. CAPA CUERPO Y PIEL */}
        <g id="layer-skin">
          {skinItem?.assetUrl ? (
            <image href={skinItem.assetUrl} width="1080" height="1080" />
          ) : (
            <BodyPlaceholder id={items.skin} skinColor={colors.skin} />
          )}
        </g>

        {/* 4. CAPA ROPA */}
        <g id="layer-outfit">
          {outfitItem?.assetUrl ? (
            <image href={outfitItem.assetUrl} width="1080" height="1080" />
          ) : (
            <OutfitPlaceholder id={items.outfit} color={colors.outfit} />
          )}
        </g>

        {/* 5. CAPA OJOS */}
        <g id="layer-eyes">
          {eyesItem?.assetUrl ? (
            <image href={eyesItem.assetUrl} width="1080" height="1080" />
          ) : (
            <EyesPlaceholder id={items.eyes} />
          )}
        </g>

        {/* 6. CAPA BOCA / EXPRESION */}
        <g id="layer-mouth">
          {mouthItem?.assetUrl ? (
            <image href={mouthItem.assetUrl} width="1080" height="1080" />
          ) : (
            <MouthPlaceholder id={items.mouth} />
          )}
        </g>

        {/* 7. CAPA PELO DELANTERO */}
        <g id="layer-hair-front">
          {hairItem?.assetUrl ? (
            <image href={hairItem.assetUrl} width="1080" height="1080" />
          ) : (
            <HairFrontPlaceholder id={items.hair} color={colors.hair} />
          )}
        </g>

        {/* 8. CAPA ACCESORIOS */}
        <g id="layer-accessory">
          {accItem?.assetUrl ? (
            <image href={accItem.assetUrl} width="1080" height="1080" />
          ) : (
            <AccessoryPlaceholder id={items.accessory} color={colors.accessory} />
          )}
        </g>
      </svg>
    );
  }
);

function BackgroundPlaceholder({ id }: { id: string }) {
  if (id === 'bg-grid') {
    const lines = [];
    for (let i = 90; i < 1080; i += 90) {
      lines.push(
        <line key={`v-${i}`} x1={i} y1={0} x2={i} y2={1080} stroke={INK} strokeOpacity="0.08" strokeWidth="3" />,
        <line key={`h-${i}`} x1={0} y1={i} x2={1080} y2={i} stroke={INK} strokeOpacity="0.08" strokeWidth="3" />
      );
    }
    return <g>{lines}</g>;
  }

  if (id === 'bg-sun') {
    return (
      <g>
        <circle cx="540" cy="490" r="350" fill="#ffffff" fillOpacity="0.45" />
        <circle cx="540" cy="490" r="285" fill="#f7c96d" fillOpacity="0.32" />
      </g>
    );
  }

  if (id === 'bg-botanical') {
    return (
      <g stroke={INK} strokeOpacity="0.16" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M110 260 C150 180, 220 150, 270 120" />
        <ellipse cx="165" cy="185" rx="34" ry="18" transform="rotate(-35 165 185)" fill="#88a487" fillOpacity="0.35" />
        <ellipse cx="220" cy="155" rx="30" ry="15" transform="rotate(-25 220 155)" fill="#88a487" fillOpacity="0.35" />
        <path d="M970 250 C920 180, 860 155, 815 125" />
        <ellipse cx="910" cy="190" rx="34" ry="18" transform="rotate(35 910 190)" fill="#d96b52" fillOpacity="0.25" />
        <ellipse cx="860" cy="155" rx="30" ry="15" transform="rotate(25 860 155)" fill="#d96b52" fillOpacity="0.25" />
        <circle cx="170" cy="870" r="14" fill="#d96b52" fillOpacity="0.3" stroke="none" />
        <circle cx="915" cy="840" r="18" fill="#88a487" fillOpacity="0.35" stroke="none" />
      </g>
    );
  }

  // Default: bg-dots
  const dots = [];
  for (let x = 90; x < 1080; x += 90) {
    for (let y = 90; y < 1080; y += 90) {
      dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={INK} fillOpacity="0.13" />);
    }
  }
  return <g>{dots}</g>;
}

function HairBackPlaceholder({ id, color }: { id: string; color: string }) {
  if (id === 'hair-wavy') {
    return (
      <path
        d="M315 390 C260 520, 285 690, 250 850 C340 890, 440 860, 540 865 C640 860, 740 890, 830 850 C795 690, 820 520, 765 390 C725 240, 650 185, 540 185 C430 185, 355 240, 315 390 Z"
        fill={color}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
    );
  }

  if (id === 'hair-buns') {
    return (
      <g fill={color} stroke={INK} strokeWidth="12">
        <circle cx="330" cy="260" r="88" />
        <circle cx="750" cy="260" r="88" />
        <ellipse cx="540" cy="400" rx="220" ry="205" />
      </g>
    );
  }

  if (id === 'hair-curly') {
    return (
      <g fill={color} stroke={INK} strokeWidth="12">
        <circle cx="335" cy="360" r="90" />
        <circle cx="315" cy="495" r="86" />
        <circle cx="355" cy="610" r="78" />
        <circle cx="745" cy="360" r="90" />
        <circle cx="765" cy="495" r="86" />
        <circle cx="725" cy="610" r="78" />
        <circle cx="430" cy="245" r="95" />
        <circle cx="650" cy="245" r="95" />
        <circle cx="540" cy="220" r="102" />
      </g>
    );
  }

  if (id === 'hair-short') {
    return (
      <path
        d="M335 430 C325 270, 415 190, 540 190 C665 190, 755 270, 745 430 C740 480, 725 510, 705 530 L375 530 C355 510, 340 480, 335 430 Z"
        fill={color}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
    );
  }

  // Default: hair-bob
  return (
    <path
      d="M325 415 C300 540, 315 655, 355 705 C420 735, 660 735, 725 705 C765 655, 780 540, 755 415 C730 250, 650 185, 540 185 C430 185, 350 250, 325 415 Z"
      fill={color}
      stroke={INK}
      strokeWidth="12"
      strokeLinejoin="round"
    />
  );
}

function BodyPlaceholder({ id, skinColor }: { id: string; skinColor: string }) {
  return (
    <g>
      {/* Cuello y hombros */}
      <path
        d="M475 630 L475 745 C475 775, 605 775, 605 745 L605 630 Z"
        fill={skinColor}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
      {/* Orejas */}
      <circle cx="355" cy="495" r="42" fill={skinColor} stroke={INK} strokeWidth="12" />
      <circle cx="725" cy="495" r="42" fill={skinColor} stroke={INK} strokeWidth="12" />
      {/* Cabeza */}
      <path
        d="M362 470 C362 325, 435 260, 540 260 C645 260, 718 325, 718 470 C718 595, 638 675, 540 675 C442 675, 362 595, 362 470 Z"
        fill={skinColor}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
      {/* Nariz sutil */}
      <path
        d="M538 485 C532 505, 534 518, 546 520"
        fill="none"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Rubor / pecas */}
      <ellipse
        cx="428"
        cy="530"
        rx={id === 'skin-hearts' ? 42 : 34}
        ry={id === 'skin-hearts' ? 24 : 18}
        fill="#eb8a82"
        fillOpacity={id === 'skin-hearts' ? '0.5' : '0.35'}
      />
      <ellipse
        cx="652"
        cy="530"
        rx={id === 'skin-hearts' ? 42 : 34}
        ry={id === 'skin-hearts' ? 24 : 18}
        fill="#eb8a82"
        fillOpacity={id === 'skin-hearts' ? '0.5' : '0.35'}
      />
      {id === 'skin-freckles' && (
        <g fill={INK} fillOpacity="0.45">
          <circle cx="412" cy="522" r="4" />
          <circle cx="432" cy="534" r="4" />
          <circle cx="448" cy="520" r="3.5" />
          <circle cx="632" cy="520" r="3.5" />
          <circle cx="648" cy="534" r="4" />
          <circle cx="668" cy="522" r="4" />
        </g>
      )}
    </g>
  );
}

function OutfitPlaceholder({ id, color }: { id: string; color: string }) {
  const clipId = useId();
  const baseTorso =
    'M295 1080 C305 865, 370 760, 470 740 C510 770, 570 770, 610 740 C710 760, 775 865, 785 1080 Z';

  if (id === 'outfit-stripes') {
    return (
      <g>
        <path d={baseTorso} fill="#fffaf3" stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <clipPath id={clipId}>
          <path d={baseTorso} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          {[800, 860, 920, 980, 1040].map((y) => (
            <rect key={y} x="270" y={y} width="540" height="26" fill={color} />
          ))}
        </g>
        <path d={baseTorso} fill="none" stroke={INK} strokeWidth="12" strokeLinejoin="round" />
      </g>
    );
  }

  if (id === 'outfit-overall') {
    return (
      <g>
        <path d={baseTorso} fill="#fffaf3" stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <path
          d="M405 765 L450 765 L450 885 L630 885 L630 765 L675 765 L700 1080 L380 1080 Z"
          fill={color}
          stroke={INK}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <circle cx="430" cy="895" r="14" fill="#f2d089" stroke={INK} strokeWidth="8" />
        <circle cx="650" cy="895" r="14" fill="#f2d089" stroke={INK} strokeWidth="8" />
      </g>
    );
  }

  if (id === 'outfit-collar') {
    return (
      <g>
        <path d={baseTorso} fill={color} stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <path
          d="M465 742 L540 818 L430 835 Z"
          fill="#fffdf9"
          stroke={INK}
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path
          d="M615 742 L540 818 L650 835 Z"
          fill="#fffdf9"
          stroke={INK}
          strokeWidth="10"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  // Default: outfit-sweater
  return (
    <g>
      <path d={baseTorso} fill={color} stroke={INK} strokeWidth="12" strokeLinejoin="round" />
      <rect
        x="458"
        y="710"
        width="164"
        height="72"
        rx="28"
        fill={color}
        stroke={INK}
        strokeWidth="12"
      />
      <line x1="496" y1="716" x2="496" y2="776" stroke={INK} strokeOpacity="0.25" strokeWidth="6" />
      <line x1="540" y1="716" x2="540" y2="776" stroke={INK} strokeOpacity="0.25" strokeWidth="6" />
      <line x1="584" y1="716" x2="584" y2="776" stroke={INK} strokeOpacity="0.25" strokeWidth="6" />
    </g>
  );
}

function EyesPlaceholder({ id }: { id: string }) {
  const brows = (
    <g stroke={INK} strokeWidth="10" strokeLinecap="round" fill="none">
      <path d="M418 424 Q455 408 492 422" />
      <path d="M588 422 Q625 408 662 424" />
    </g>
  );

  if (id === 'eyes-happy') {
    return (
      <g>
        {brows}
        <path d="M425 480 Q456 446 488 480" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M592 480 Q624 446 655 480" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      </g>
    );
  }

  if (id === 'eyes-wink') {
    return (
      <g>
        {brows}
        <circle cx="456" cy="472" r="18" fill={INK} />
        <circle cx="462" cy="465" r="6" fill="#ffffff" />
        <path d="M592 478 Q624 448 655 478" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      </g>
    );
  }

  if (id === 'eyes-dreamy') {
    return (
      <g>
        {brows}
        <path d="M425 470 Q456 492 488 470" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M592 470 Q624 492 655 470" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <line x1="422" y1="472" x2="410" y2="482" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <line x1="658" y1="472" x2="670" y2="482" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      </g>
    );
  }

  // Default: eyes-classic
  return (
    <g>
      {brows}
      <circle cx="456" cy="472" r="18" fill={INK} />
      <circle cx="462" cy="465" r="6" fill="#ffffff" />
      <circle cx="624" cy="472" r="18" fill={INK} />
      <circle cx="630" cy="465" r="6" fill="#ffffff" />
    </g>
  );
}

function MouthPlaceholder({ id }: { id: string }) {
  if (id === 'mouth-laugh') {
    return (
      <path
        d="M495 562 Q540 572 585 562 Q578 616 540 616 Q502 616 495 562 Z"
        fill="#d66c65"
        stroke={INK}
        strokeWidth="10"
        strokeLinejoin="round"
      />
    );
  }

  if (id === 'mouth-calm') {
    return (
      <path d="M510 578 Q540 588 570 578" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
    );
  }

  if (id === 'mouth-cat') {
    return (
      <path
        d="M500 572 Q520 595 540 574 Q560 595 580 572"
        fill="none"
        stroke={INK}
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }

  // Default: mouth-smile
  return (
    <path d="M496 566 Q540 606 584 566" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
  );
}

function HairFrontPlaceholder({ id, color }: { id: string; color: string }) {
  if (id === 'hair-curly') {
    return (
      <g fill={color} stroke={INK} strokeWidth="12">
        <circle cx="425" cy="310" r="62" />
        <circle cx="510" cy="290" r="68" />
        <circle cx="605" cy="296" r="64" />
        <circle cx="670" cy="332" r="52" />
      </g>
    );
  }

  if (id === 'hair-short') {
    return (
      <path
        d="M350 405 C365 275, 445 218, 540 218 C635 218, 715 275, 730 405 C695 360, 650 342, 600 358 C570 330, 515 328, 480 356 C432 340, 385 360, 350 405 Z"
        fill={color}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
    );
  }

  // Soft bangs for bob, wavy, buns
  return (
    <path
      d="M356 425 C358 275, 440 215, 540 215 C640 215, 722 275, 724 425 C685 375, 645 340, 588 332 C565 365, 540 376, 512 376 C476 376, 452 355, 438 335 C398 352, 376 382, 356 425 Z"
      fill={color}
      stroke={INK}
      strokeWidth="12"
      strokeLinejoin="round"
    />
  );
}

function AccessoryPlaceholder({ id, color }: { id: string; color: string }) {
  if (id === 'acc-none') return null;

  if (id === 'acc-glasses') {
    return (
      <g fill="#ffffff" fillOpacity="0.18" stroke={color} strokeWidth="11">
        <circle cx="456" cy="472" r="62" />
        <circle cx="624" cy="472" r="62" />
        <path d="M518 472 Q540 460 562 472" fill="none" />
        <line x1="394" y1="468" x2="364" y2="462" />
        <line x1="686" y1="468" x2="716" y2="462" />
      </g>
    );
  }

  if (id === 'acc-beret') {
    return (
      <g>
        <path
          d="M350 302 C355 182, 510 135, 675 182 C755 206, 770 278, 712 314 C612 268, 450 264, 350 302 Z"
          fill={color}
          stroke={INK}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path d="M540 164 L548 126" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      </g>
    );
  }

  if (id === 'acc-earrings') {
    return (
      <g fill={color} stroke={INK} strokeWidth="8">
        <circle cx="346" cy="548" r="18" />
        <circle cx="346" cy="548" r="6" fill="#fffdf9" stroke="none" />
        <circle cx="734" cy="548" r="18" />
        <circle cx="734" cy="548" r="6" fill="#fffdf9" stroke="none" />
      </g>
    );
  }

  if (id === 'acc-scarf') {
    return (
      <g fill={color} stroke={INK} strokeWidth="11" strokeLinejoin="round">
        <path d="M452 722 Q540 778 628 722 L640 780 Q540 830 440 780 Z" />
        <path d="M575 776 L628 866 L565 882 L540 792 Z" />
      </g>
    );
  }

  return null;
}
