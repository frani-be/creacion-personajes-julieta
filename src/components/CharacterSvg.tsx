import { forwardRef, useId } from 'react';
import { CATALOG_ITEMS, DEFAULT_DETAIL_COLORS } from '../data/catalog';
import type { CharacterSelection } from '../types/character';

interface CharacterSvgProps {
  selection: CharacterSelection;
  className?: string;
  transparentBackground?: boolean;
}

const INK = '#1d1a1a';
const RED = '#e3173a';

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
    const topItem = findItem(items.top);
    const bottomItem = findItem(items.bottom);
    const shoesItem = findItem(items.shoes);
    const accItem = findItem(items.accessory);
    const topDetail = colors.topDetail ?? DEFAULT_DETAIL_COLORS.topDetail;
    const bottomDetail = colors.bottomDetail ?? DEFAULT_DETAIL_COLORS.bottomDetail;
    const shoesDetail = colors.shoesDetail ?? DEFAULT_DETAIL_COLORS.shoesDetail;
    const accessoryDetail = colors.accessoryDetail ?? DEFAULT_DETAIL_COLORS.accessoryDetail;
    const lips = colors.lips ?? DEFAULT_DETAIL_COLORS.lips;

    const bottomOverTop = items.bottom === 'bottom-dress' || items.bottom === 'bottom-overall';

    return (
      <svg
        ref={ref}
        viewBox="0 0 1080 1080"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={`Personaje ${selection.name || 'Mi personaje'}`}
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

        {/* Sombra sutil en el suelo */}
        <ellipse cx="540" cy="996" rx="175" ry="22" fill={INK} fillOpacity="0.1" />

        {/* 2. CAPA PELO TRASERO */}
        <g id="layer-hair-back">
          {hairItem?.backAssetUrl ? (
            <image href={hairItem.backAssetUrl} width="1080" height="1080" />
          ) : (
            <HairBackPlaceholder id={items.hair} color={colors.hair} />
          )}
        </g>

        {/* 3. CAPA CUERPO COMPLETO Y PIEL */}
        <g id="layer-skin">
          {skinItem?.assetUrl ? (
            <image href={skinItem.assetUrl} width="1080" height="1080" />
          ) : (
            <FullBodyPlaceholder id={items.skin} skinColor={colors.skin} />
          )}
        </g>

        {/* 4. CAPA CALZADO */}
        <g id="layer-shoes">
          {shoesItem?.assetUrl ? (
            <image href={shoesItem.assetUrl} width="1080" height="1080" />
          ) : (
            <ShoesPlaceholder id={items.shoes} color={colors.shoes} detail={shoesDetail} />
          )}
        </g>

        {/* 5 y 6. CAPAS ROPA (Parte superior + Parte inferior / Vestido) */}
        {!bottomOverTop && (
          <g id="layer-bottom">
            {bottomItem?.assetUrl ? (
              <image href={bottomItem.assetUrl} width="1080" height="1080" />
            ) : (
              <BottomPlaceholder id={items.bottom} color={colors.bottom} detail={bottomDetail} />
            )}
          </g>
        )}

        <g id="layer-top">
          {topItem?.assetUrl ? (
            <image href={topItem.assetUrl} width="1080" height="1080" />
          ) : (
            <TopPlaceholder id={items.top} color={colors.top} detail={topDetail} />
          )}
        </g>

        {bottomOverTop && (
          <g id="layer-bottom">
            {bottomItem?.assetUrl ? (
              <image href={bottomItem.assetUrl} width="1080" height="1080" />
            ) : (
              <BottomPlaceholder id={items.bottom} color={colors.bottom} detail={bottomDetail} />
            )}
          </g>
        )}

        {/* 7. CAPA OJOS */}
        <g id="layer-eyes">
          {eyesItem?.assetUrl ? (
            <image href={eyesItem.assetUrl} width="1080" height="1080" />
          ) : (
            <EyesPlaceholder id={items.eyes} />
          )}
        </g>

        {/* 8. CAPA BOCA / EXPRESION */}
        <g id="layer-mouth">
          {mouthItem?.assetUrl ? (
            <image href={mouthItem.assetUrl} width="1080" height="1080" />
          ) : (
            <MouthPlaceholder id={items.mouth} lips={lips} />
          )}
        </g>

        {/* 9. CAPA PELO DELANTERO */}
        <g id="layer-hair-front">
          {hairItem?.assetUrl ? (
            <image href={hairItem.assetUrl} width="1080" height="1080" />
          ) : (
            <HairFrontPlaceholder id={items.hair} color={colors.hair} />
          )}
        </g>

        {/* 10. CAPA ACCESORIOS */}
        <g id="layer-accessory">
          {accItem?.assetUrl ? (
            <image href={accItem.assetUrl} width="1080" height="1080" />
          ) : (
            <AccessoryPlaceholder id={items.accessory} color={colors.accessory} detail={accessoryDetail} />
          )}
        </g>
      </svg>
    );
  }
);

function BackgroundPlaceholder({ id }: { id: string }) {
  if (id === 'bg-grid') {
    const lines = [];
    for (let i = 54; i < 1080; i += 54) {
      lines.push(
        <line key={`v-${i}`} x1={i} y1={0} x2={i} y2={1080} stroke={RED} strokeOpacity="0.16" strokeWidth="2.5" />,
        <line key={`h-${i}`} x1={0} y1={i} x2={1080} y2={i} stroke={RED} strokeOpacity="0.16" strokeWidth="2.5" />
      );
    }
    return <g>{lines}</g>;
  }

  if (id === 'bg-sun') {
    return (
      <g>
        <circle cx="540" cy="480" r="360" fill="#ffffff" fillOpacity="0.45" />
        <circle cx="540" cy="480" r="290" fill="#f7c96d" fillOpacity="0.3" />
      </g>
    );
  }

  if (id === 'bg-stars') {
    const pts = [
      [165, 190], [885, 185], [210, 480], [885, 510], [185, 810], [875, 800],
    ];
    return (
      <g fill={RED} stroke={INK} strokeWidth="4" strokeLinejoin="round">
        {pts.map(([x, y], idx) => (
          <path
            key={idx}
            transform={`rotate(${idx * 17 - 30} ${x} ${y})`}
            d={`M${x} ${y - 30} L${x + 9} ${y - 10} L${x + 30} ${y - 9} L${x + 14} ${y + 5} L${x + 19} ${y + 27} L${x} ${y + 15} L${x - 19} ${y + 27} L${x - 14} ${y + 5} L${x - 30} ${y - 9} L${x - 9} ${y - 10} Z`}
          />
        ))}
      </g>
    );
  }

  const dots = [];
  for (let x = 90; x < 1080; x += 90) {
    for (let y = 90; y < 1080; y += 90) {
      dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={INK} fillOpacity="0.14" />);
    }
  }
  return <g>{dots}</g>;
}

function HairBackPlaceholder({ id, color }: { id: string; color: string }) {
  if (id === 'hair-long') {
    return (
      <path
        d="M395 230 C365 340, 355 480, 378 585 C430 615, 650 615, 702 585 C725 480, 715 340, 685 230 C660 115, 420 115, 395 230 Z"
        fill={color}
        stroke={INK}
        strokeWidth="9"
        strokeLinejoin="round"
      />
    );
  }
  if (id === 'hair-buns') {
    return (
      <g fill={color} stroke={INK} strokeWidth="8">
        <circle cx="408" cy="135" r="54" />
        <circle cx="672" cy="135" r="54" />
        <ellipse cx="540" cy="215" rx="135" ry="125" />
      </g>
    );
  }
  if (id === 'hair-curly') {
    const puffs = [
      [410, 175, 58], [670, 175, 58], [390, 260, 56], [690, 260, 56],
      [420, 330, 50], [660, 330, 50], [470, 120, 56], [610, 120, 56], [540, 108, 60],
    ];
    return (
      <g fill={color} stroke={INK} strokeWidth="8">
        {puffs.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
    );
  }
  if (id === 'hair-short') {
    return (
      <ellipse cx="540" cy="200" rx="130" ry="118" fill={color} stroke={INK} strokeWidth="8" />
    );
  }
  // hair-bob: melena Julieta con puntas hacia afuera
  return (
    <path
      d="M404 222 C390 300, 392 360, 372 414 C396 404, 418 410, 436 400 C486 414, 594 414, 644 400 C662 410, 686 404, 710 414 C688 360, 690 300, 676 222 C660 104, 420 104, 404 222 Z"
      fill={color}
      stroke={INK}
      strokeWidth="9"
      strokeLinejoin="round"
    />
  );
}

function FullBodyPlaceholder({ id, skinColor }: { id: string; skinColor: string }) {
  return (
    <g>
      {/* Piernas */}
      <rect x="476" y="615" width="46" height="315" rx="22" fill={skinColor} stroke={INK} strokeWidth="8" />
      <rect x="558" y="615" width="46" height="315" rx="22" fill={skinColor} stroke={INK} strokeWidth="8" />

      {/* Brazos y manos */}
      <path
        d="M450 422 C412 480, 395 552, 396 626 C397 648, 426 650, 432 628 C440 568, 452 515, 474 475"
        fill={skinColor}
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M630 422 C668 480, 685 552, 684 626 C683 648, 654 650, 648 628 C640 568, 628 515, 606 475"
        fill={skinColor}
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Torso base */}
      <path
        d="M458 408 C458 395, 622 395, 622 408 L612 630 L468 630 Z"
        fill={skinColor}
        stroke={INK}
        strokeWidth="9"
        strokeLinejoin="round"
      />

      {/* Cuello */}
      <rect x="514" y="346" width="52" height="68" rx="22" fill={skinColor} stroke={INK} strokeWidth="8" />

      {/* Orejas */}
      <ellipse cx="426" cy="252" rx="18" ry="25" fill={skinColor} stroke={INK} strokeWidth="8" />
      <ellipse cx="654" cy="252" rx="18" ry="25" fill={skinColor} stroke={INK} strokeWidth="8" />

      {/* Cabeza */}
      <ellipse cx="540" cy="245" rx="114" ry="120" fill={skinColor} stroke={INK} strokeWidth="8" />

      {/* Rubor mejillas (rosa Julieta) */}
      <ellipse cx="472" cy="282" rx="25" ry="14" fill="#f39aab" fillOpacity="0.62" />
      <ellipse cx="608" cy="282" rx="25" ry="14" fill="#f39aab" fillOpacity="0.62" />

      {id === 'skin-freckles' && (
        <g fill={INK} fillOpacity="0.62">
          <circle cx="462" cy="280" r="3" />
          <circle cx="474" cy="288" r="3" />
          <circle cx="484" cy="278" r="3" />
          <circle cx="596" cy="278" r="3" />
          <circle cx="606" cy="288" r="3" />
          <circle cx="618" cy="280" r="3" />
        </g>
      )}

      {id === 'skin-hearts' && (
        <path
          d="M614 275 C614 268, 623 265, 626 271 C629 265, 638 268, 638 275 C638 283, 626 290, 626 290 C626 290, 614 283, 614 275 Z"
          fill={RED}
        />
      )}

      {/* Naricita mínima */}
      <path d="M538 266 L542 266" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function ShoesPlaceholder({ id, color, detail }: { id: string; color: string; detail: string }) {
  if (id === 'shoes-sneakers') {
    return (
      <g>
        {/* Calcetines cortos */}
        <rect x="476" y="888" width="46" height="40" fill={detail} stroke={INK} strokeWidth="8" />
        <rect x="558" y="888" width="46" height="40" fill={detail} stroke={INK} strokeWidth="8" />
        {/* Zapatilla izquierda */}
        <path d="M452 932 C452 912, 524 912, 526 932 L526 972 C526 984, 444 986, 444 970 Z" fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="444" y="968" width="82" height="16" rx="6" fill={detail} stroke={INK} strokeWidth="7" />
        {/* Zapatilla derecha */}
        <path d="M554 932 C556 912, 628 912, 628 932 L636 970 C636 986, 554 984, 554 972 Z" fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="554" y="968" width="82" height="16" rx="6" fill={detail} stroke={INK} strokeWidth="7" />
      </g>
    );
  }

  if (id === 'shoes-boots') {
    return (
      <g fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round">
        <path d="M472 858 L526 858 L526 978 L446 978 C446 948, 472 938, 472 918 Z" />
        <path d="M554 858 L608 858 L608 918 C608 938, 634 948, 634 978 L554 978 Z" />
        <rect x="446" y="962" width="80" height="16" rx="5" fill={detail} />
        <rect x="554" y="962" width="80" height="16" rx="5" fill={detail} />
      </g>
    );
  }

  if (id === 'shoes-loafers') {
    return (
      <g>
        <rect x="476" y="886" width="46" height="42" fill={detail} stroke={INK} strokeWidth="8" />
        <rect x="558" y="886" width="46" height="42" fill={detail} stroke={INK} strokeWidth="8" />
        <path d="M450 936 C456 920, 524 920, 526 940 L526 978 L446 978 Z" fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M554 940 C556 920, 624 920, 630 936 L634 978 L554 978 Z" fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <line x1="468" y1="948" x2="508" y2="948" stroke="#fffdfa" strokeWidth="6" strokeLinecap="round" />
        <line x1="572" y1="948" x2="612" y2="948" stroke="#fffdfa" strokeWidth="6" strokeLinecap="round" />
      </g>
    );
  }

  // shoes-maryjane
  return (
    <g>
      {/* Calcetines altos blancos */}
      <rect x="476" y="852" width="46" height="78" fill={detail} stroke={INK} strokeWidth="8" />
      <rect x="558" y="852" width="46" height="78" fill={detail} stroke={INK} strokeWidth="8" />
      {/* Zapatos Mary Jane */}
      <path d="M450 946 C454 924, 524 924, 526 946 L526 980 L446 980 Z" fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      <path d="M554 946 C556 924, 626 924, 630 946 L634 980 L554 980 Z" fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      {/* Correa */}
      <line x1="472" y1="934" x2="522" y2="934" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <line x1="558" y1="934" x2="608" y2="934" stroke={INK} strokeWidth="8" strokeLinecap="round" />
    </g>
  );
}

function BottomPlaceholder({ id, color, detail }: { id: string; color: string; detail: string }) {
  if (id === 'bottom-skirt') {
    return (
      <g>
        <path
          d="M462 595 L618 595 L664 776 C600 792, 480 792, 416 776 Z"
          fill={color}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <rect x="462" y="588" width="156" height="20" rx="6" fill={detail} stroke={INK} strokeWidth="7" />
        <line x1="504" y1="600" x2="482" y2="780" stroke={INK} strokeOpacity="0.28" strokeWidth="6" />
        <line x1="540" y1="600" x2="540" y2="784" stroke={INK} strokeOpacity="0.28" strokeWidth="6" />
        <line x1="576" y1="600" x2="598" y2="780" stroke={INK} strokeOpacity="0.28" strokeWidth="6" />
      </g>
    );
  }

  if (id === 'bottom-wide') {
    return (
      <g fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round">
        <path d="M464 595 L616 595 L642 912 L552 912 L540 706 L528 912 L438 912 Z" />
        <rect x="462" y="588" width="156" height="20" rx="6" fill={detail} stroke={INK} strokeWidth="7" />
      </g>
    );
  }

  if (id === 'bottom-dress') {
    return (
      <g fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round">
        <rect x="478" y="405" width="24" height="100" rx="8" fill={detail} />
        <rect x="578" y="405" width="24" height="100" rx="8" fill={detail} />
        <path d="M466 495 L614 495 L666 792 C600 810, 480 810, 414 792 Z" />
      </g>
    );
  }

  if (id === 'bottom-overall') {
    return (
      <g>
        <rect x="480" y="406" width="24" height="110" rx="8" fill={color} stroke={INK} strokeWidth="8" />
        <rect x="576" y="406" width="24" height="110" rx="8" fill={color} stroke={INK} strokeWidth="8" />
        <path
          d="M472 505 L608 505 L622 908 L552 908 L540 715 L528 908 L458 908 Z"
          fill={color}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <rect x="506" y="538" width="68" height="48" rx="10" fill={detail} stroke={INK} strokeWidth="7" />
        <circle cx="492" cy="516" r="7" fill={detail} stroke={INK} strokeWidth="5" />
        <circle cx="588" cy="516" r="7" fill={detail} stroke={INK} strokeWidth="5" />
      </g>
    );
  }

  // bottom-pants (pantalon recto)
  return (
    <g fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round">
      <path d="M466 595 L614 595 L622 906 L552 906 L540 712 L528 906 L458 906 Z" />
      <rect x="462" y="588" width="156" height="20" rx="6" fill={detail} stroke={INK} strokeWidth="7" />
    </g>
  );
}

function TopPlaceholder({ id, color, detail }: { id: string; color: string; detail: string }) {
  const clipId = useId();
  const baseBody =
    'M452 406 C495 424, 585 424, 628 406 L678 552 L636 566 L618 492 L620 612 L460 612 L462 492 L444 566 L402 552 Z';

  if (id === 'top-hearts') {
    const hearts = [
      [478, 448], [540, 440], [602, 448], [458, 500], [520, 492], [582, 500],
      [638, 506], [478, 552], [540, 546], [602, 552], [500, 598], [580, 598],
    ];
    return (
      <g>
        <path d={baseBody} fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <clipPath id={clipId}>
          <path d={baseBody} />
        </clipPath>
        <g clipPath={`url(#${clipId})`} fill={detail}>
          {hearts.map(([x, y]) => (
            <path
              key={`${x}-${y}`}
              d={`M${x} ${y + 9} C${x - 13} ${y + 1}, ${x - 12} ${y - 10}, ${x - 5} ${y - 10} C${x - 1} ${y - 10}, ${x} ${y - 6}, ${x} ${y - 6} C${x} ${y - 6}, ${x + 1} ${y - 10}, ${x + 5} ${y - 10} C${x + 12} ${y - 10}, ${x + 13} ${y + 1}, ${x} ${y + 9} Z`}
            />
          ))}
        </g>
        <path d={baseBody} fill="none" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        {/* Cuello camisero */}
        <path d="M498 404 L540 444 L520 456 Z M582 404 L540 444 L560 456 Z" fill="#fffdfa" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <line x1="540" y1="446" x2="540" y2="612" stroke={INK} strokeWidth="5" />
      </g>
    );
  }

  if (id === 'top-stripes') {
    return (
      <g>
        <path d={baseBody} fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <clipPath id={clipId}>
          <path d={baseBody} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          {[432, 466, 500, 534, 568, 602].map((y) => (
            <rect key={y} x="390" y={y} width="300" height="16" fill={detail} />
          ))}
        </g>
        <path d={baseBody} fill="none" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      </g>
    );
  }

  if (id === 'top-cardigan') {
    return (
      <g>
        <path d={baseBody} fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M510 412 L540 488 L570 412 Z" fill={detail} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <line x1="540" y1="488" x2="540" y2="612" stroke={INK} strokeWidth="8" />
        <circle cx="526" cy="518" r="6" fill={detail} stroke={INK} strokeWidth="4" />
        <circle cx="526" cy="554" r="6" fill={detail} stroke={INK} strokeWidth="4" />
        <circle cx="526" cy="590" r="6" fill={detail} stroke={INK} strokeWidth="4" />
      </g>
    );
  }

  if (id === 'top-blouse') {
    return (
      <g>
        <path d={baseBody} fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        {/* Cuello bobo blanco */}
        <path
          d="M506 404 C480 426, 488 462, 536 446 C588 462, 600 426, 574 404 Z"
          fill={detail}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (id === 'top-hoodie') {
    return (
      <g>
        <path d={baseBody} fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        {/* Capucha + bolsillo canguro */}
        <path d="M492 406 C508 446, 572 446, 588 406" fill="none" stroke={INK} strokeWidth="8" />
        <line x1="522" y1="436" x2="522" y2="486" stroke={detail} strokeWidth="6" strokeLinecap="round" />
        <line x1="558" y1="436" x2="558" y2="486" stroke={detail} strokeWidth="6" strokeLinecap="round" />
        <path d="M494 548 L586 548 L596 594 L484 594 Z" fill={color} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
      </g>
    );
  }

  // top-sweater (chaleco cuello alto)
  return (
    <g>
      <path d={baseBody} fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      <rect x="502" y="378" width="76" height="44" rx="14" fill={color} stroke={INK} strokeWidth="8" />
      <line x1="524" y1="384" x2="524" y2="416" stroke={detail} strokeWidth="5" />
      <line x1="540" y1="384" x2="540" y2="416" stroke={detail} strokeWidth="5" />
      <line x1="556" y1="384" x2="556" y2="416" stroke={detail} strokeWidth="5" />
    </g>
  );
}

function EyesPlaceholder({ id }: { id: string }) {
  if (id === 'eyes-happy') {
    return (
      <g fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round">
        <path d="M474 248 Q492 228 510 248" />
        <path d="M570 248 Q588 228 606 248" />
      </g>
    );
  }
  if (id === 'eyes-wink') {
    return (
      <g>
        <circle cx="492" cy="244" r="10.5" fill={INK} />
        <circle cx="488" cy="240" r="3" fill="#ffffff" />
        <path d="M570 246 Q588 230 606 246" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      </g>
    );
  }
  if (id === 'eyes-sparkle') {
    return (
      <g>
        <circle cx="492" cy="244" r="13" fill={INK} />
        <circle cx="487" cy="239" r="4.5" fill="#ffffff" />
        <circle cx="496" cy="249" r="2.5" fill="#ffffff" />
        <circle cx="588" cy="244" r="13" fill={INK} />
        <circle cx="583" cy="239" r="4.5" fill="#ffffff" />
        <circle cx="592" cy="249" r="2.5" fill="#ffffff" />
      </g>
    );
  }
  // eyes-classic: ojitos ovalados con cejita, como Julieta
  return (
    <g>
      <ellipse cx="494" cy="246" rx="8.5" ry="13" fill={INK} />
      <ellipse cx="586" cy="246" rx="8.5" ry="13" fill={INK} />
      <path d="M572 214 Q586 204 600 212" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function MouthPlaceholder({ id, lips }: { id: string; lips: string }) {
  if (id === 'mouth-cherry') {
    return (
      <g>
        <ellipse cx="540" cy="304" rx="15" ry="11" fill={lips} stroke={INK} strokeWidth="5" />
        <path d="M527 304 Q540 308 553 304" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    );
  }
  if (id === 'mouth-laugh') {
    return (
      <path d="M512 292 Q540 330 568 292 Z" fill={lips} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
    );
  }
  if (id === 'mouth-cat') {
    return (
      <path d="M516 296 Q528 310 540 296 Q552 310 564 296" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    );
  }
  if (id === 'mouth-calm') {
    return <line x1="522" y1="300" x2="558" y2="300" stroke={INK} strokeWidth="7" strokeLinecap="round" />;
  }
  return <path d="M516 294 Q540 318 564 294" fill="none" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />;
}

function HairFrontPlaceholder({ id, color }: { id: string; color: string }) {
  if (id === 'hair-short') {
    return (
      <path
        d="M428 214 C440 120, 640 120, 652 214 C622 184, 588 192, 560 176 C530 198, 492 182, 428 214 Z"
        fill={color}
        stroke={INK}
        strokeWidth="9"
        strokeLinejoin="round"
      />
    );
  }
  if (id === 'hair-curly') {
    return (
      <g fill={color} stroke={INK} strokeWidth="8">
        <circle cx="464" cy="158" r="40" />
        <circle cx="516" cy="146" r="42" />
        <circle cx="570" cy="146" r="42" />
        <circle cx="620" cy="160" r="38" />
      </g>
    );
  }
  // hair-bob: flequillo lateral de Julieta
  return (
    <path
      d="M420 246 C410 140, 476 108, 548 108 C622 108, 668 150, 660 238 C646 206, 626 186, 600 172 C566 206, 492 236, 420 246 Z"
      fill={color}
      stroke={INK}
      strokeWidth="9"
      strokeLinejoin="round"
    />
  );
}

function AccessoryPlaceholder({ id, color, detail }: { id: string; color: string; detail: string }) {
  if (id === 'acc-none') return null;

  if (id === 'acc-bow') {
    return (
      <g transform="translate(636 150) rotate(18)" stroke={INK} strokeWidth="6" strokeLinejoin="round">
        <path d="M0 0 L-44 -26 C-54 -6, -54 10, -44 28 Z" fill={color} />
        <path d="M0 0 L44 -26 C54 -6, 54 10, 44 28 Z" fill={color} />
        <path d="M-6 4 L-22 46 M6 4 L20 46" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="0" r="11" fill={detail} />
      </g>
    );
  }

  if (id === 'acc-tote') {
    return (
      <g>
        {/* Asa colgada al brazo derecho */}
        <path d="M640 536 C648 484, 686 484, 694 544" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        {/* Bolsa tote */}
        <path
          d="M622 548 L718 548 L728 666 C728 676, 720 684, 710 684 L630 684 C620 684, 612 676, 612 666 Z"
          fill={detail}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Corazon / estampado en la tote */}
        <path
          d="M670 634 C652 620, 650 604, 662 602 C668 601, 670 608, 670 608 C670 608, 672 601, 678 602 C690 604, 688 620, 670 634 Z"
          fill={color}
          stroke={INK}
          strokeWidth="5"
        />
      </g>
    );
  }

  if (id === 'acc-glasses') {
    return (
      <g fill="none" stroke={color} strokeWidth="8">
        <circle cx="490" cy="246" r="32" />
        <circle cx="590" cy="246" r="32" />
        <line x1="522" y1="246" x2="558" y2="246" />
        <line x1="458" y1="242" x2="430" y2="236" />
        <line x1="622" y1="242" x2="650" y2="236" />
      </g>
    );
  }

  if (id === 'acc-beret') {
    return (
      <g>
        <path
          d="M424 156 C444 82, 646 82, 666 156 C614 140, 476 140, 424 156 Z"
          fill={color}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <line x1="544" y1="100" x2="554" y2="82" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      </g>
    );
  }

  if (id === 'acc-scarf') {
    return (
      <g fill={color} stroke={INK} strokeWidth="8" strokeLinejoin="round">
        <rect x="486" y="384" width="108" height="44" rx="18" />
        <path d="M558 416 L598 416 L608 518 L566 518 Z" />
      </g>
    );
  }

  if (id === 'acc-flower') {
    return (
      <g transform="translate(626 168)">
        <circle cx="0" cy="-16" r="14" fill={color} stroke={INK} strokeWidth="6" />
        <circle cx="15" cy="-5" r="14" fill={color} stroke={INK} strokeWidth="6" />
        <circle cx="10" cy="14" r="14" fill={color} stroke={INK} strokeWidth="6" />
        <circle cx="-10" cy="14" r="14" fill={color} stroke={INK} strokeWidth="6" />
        <circle cx="-15" cy="-5" r="14" fill={color} stroke={INK} strokeWidth="6" />
        <circle cx="0" cy="0" r="10" fill={detail} stroke={INK} strokeWidth="6" />
      </g>
    );
  }

  return null;
}
