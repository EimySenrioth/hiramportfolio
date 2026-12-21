import { useId, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { polygons } from '@tokens/index.js';
import styles from './ProfilePortrait.module.css';

const {
  leftGridBoxes,
  centerTopBox,
  centerBottomBox,
  rightTopSquare,
  rightTopRect,
  bottomBackBox,
  topLeftTriangle,
  bottomRightTriangle,
  hexagons,
  viewBox,
} = polygons.portraitFourFrames;

export function ProfilePortrait({ portraitUrl = '/avatar.webp', altPhotoUrl = '/canalyt.webp' }) {
  const [showAlt, setShowAlt] = useState(false);
  const uid = useId().replace(/:/g, '');
  const currentSrc = showAlt && altPhotoUrl ? altPhotoUrl : portraitUrl;
  const modeLabel = showAlt && altPhotoUrl ? 'TU' : 'YO';

  const clipCenterTop = `clip-center-top-${uid}`;
  const clipCenterBottom = `clip-center-bottom-${uid}`;
  const clipRightSquare = `clip-right-sq-${uid}`;
  const clipRightRect = `clip-right-rect-${uid}`;
  const clipBottom = `clip-bottom-${uid}`;
  const clipTriTopLeft = `clip-tri-tl-${uid}`;
  const clipTriBottomRight = `clip-tri-br-${uid}`;
  const shadowId = `frame-shadow-${uid}`;

  return (
    <div className={styles.portraitCard}>
      <svg
        className={styles.fourFramesSvg}
        viewBox={viewBox}
        role="img"
        aria-label="Foto de perfil en composición geométrica con centro dividido y dos triángulos"
      >
        <defs>
          <clipPath id={clipBottom}>
            <rect {...bottomBackBox} rx="2" />
          </clipPath>
          {leftGridBoxes.map((box, idx) => (
            <clipPath key={`${box.x}-${box.y}`} id={`clip-left-cell-${idx}-${uid}`}>
              <rect {...box} rx="1.5" />
            </clipPath>
          ))}
          <clipPath id={clipRightSquare}>
            <rect {...rightTopSquare} rx="2" />
          </clipPath>
          <clipPath id={clipRightRect}>
            <rect {...rightTopRect} rx="2" />
          </clipPath>
          <clipPath id={clipCenterTop}>
            <rect {...centerTopBox} rx="2" />
          </clipPath>
          <clipPath id={clipCenterBottom}>
            <rect {...centerBottomBox} rx="2" />
          </clipPath>
          <clipPath id={clipTriTopLeft}>
            <polygon points={topLeftTriangle} />
          </clipPath>
          <clipPath id={clipTriBottomRight}>
            <polygon points={bottomRightTriangle} />
          </clipPath>
          {hexagons.map((points, idx) => (
            <clipPath key={points} id={`clip-hex-${idx}-${uid}`}>
              <polygon points={points} />
            </clipPath>
          ))}

          <filter id={shadowId} x="-15%" y="-10%" width="130%" height="125%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#01010a" floodOpacity="0.72" />
          </filter>
        </defs>

        <g stroke="rgba(251, 253, 254, 0.85)" strokeWidth="1.35" fill="none">
          <line x1="192" y1="13" x2="212" y2="13" />
          <line x1="184" y1="20" x2="220" y2="20" />

          <line x1="46" y1="258" x2="46" y2="338" />
          <line x1="74" y1="258" x2="74" y2="352" />
          <polyline points="188,218 236,218 236,361" />
        </g>

        {/* Hexágonos con la fotografía en los remates inferiores */}
        {hexagons.map((points, idx) => (
          <g key={points} filter={`url(#${shadowId})`}>
            <g clipPath={`url(#clip-hex-${idx}-${uid})`}>
              <polygon points={points} fill="#081326" />
              <image
                href={currentSrc}
                x="14"
                y="10"
                width="252"
                height="372"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
            <polygon points={points} fill="none" stroke="#fbfdfe" strokeWidth="1.7" />
          </g>
        ))}

        {/* Cuadro inferior trasero */}
        <g filter={`url(#${shadowId})`}>
          <g clipPath={`url(#${clipBottom})`}>
            <rect {...bottomBackBox} fill="#081326" />
            <image
              href={currentSrc}
              x="14"
              y="10"
              width="252"
              height="372"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <rect {...bottomBackBox} rx="2" fill="none" stroke="#fbfdfe" strokeWidth="2.1" />
        </g>

        {/* Triángulo superior izquierdo */}
        <g filter={`url(#${shadowId})`}>
          <g clipPath={`url(#${clipTriTopLeft})`}>
            <polygon points={topLeftTriangle} fill="#081326" />
            <image
              href={currentSrc}
              x="14"
              y="10"
              width="252"
              height="372"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <polygon points={topLeftTriangle} fill="none" stroke="#fbfdfe" strokeWidth="2.1" />
        </g>

        {/* Triángulo inferior derecho */}
        <g filter={`url(#${shadowId})`}>
          <g clipPath={`url(#${clipTriBottomRight})`}>
            <polygon points={bottomRightTriangle} fill="#081326" />
            <image
              href={currentSrc}
              x="14"
              y="10"
              width="252"
              height="372"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <polygon points={bottomRightTriangle} fill="none" stroke="#fbfdfe" strokeWidth="2.1" />
        </g>

        {/* Cuadro izquierdo partido en 9 (rejilla 3x3) */}
        <g filter={`url(#${shadowId})`}>
          {leftGridBoxes.map((box, idx) => (
            <g key={`${box.x}-${box.y}`}>
              <g clipPath={`url(#clip-left-cell-${idx}-${uid})`}>
                <rect {...box} fill="#081326" />
                <image
                  href={currentSrc}
                  x="14"
                  y="10"
                  width="252"
                  height="372"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
              <rect {...box} rx="1.5" fill="none" stroke="#fbfdfe" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        {/* Rectángulo derecho */}
        <g filter={`url(#${shadowId})`}>
          <g clipPath={`url(#${clipRightRect})`}>
            <rect {...rightTopRect} fill="#081326" />
            <image
              href={currentSrc}
              x="14"
              y="10"
              width="252"
              height="372"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <rect {...rightTopRect} rx="2" fill="none" stroke="#fbfdfe" strokeWidth="2.1" />
        </g>

        {/* Mitad superior del cuadro central dividido */}
        <g filter={`url(#${shadowId})`}>
          <g clipPath={`url(#${clipCenterTop})`}>
            <rect {...centerTopBox} fill="#081326" />
            <image
              href={currentSrc}
              x="14"
              y="10"
              width="252"
              height="372"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <rect {...centerTopBox} rx="2" fill="none" stroke="#fbfdfe" strokeWidth="2.3" />
        </g>

        {/* Mitad inferior del cuadro central dividido */}
        <g filter={`url(#${shadowId})`}>
          <g clipPath={`url(#${clipCenterBottom})`}>
            <rect {...centerBottomBox} fill="#081326" />
            <image
              href={currentSrc}
              x="14"
              y="10"
              width="252"
              height="372"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <rect {...centerBottomBox} rx="2" fill="none" stroke="#fbfdfe" strokeWidth="2.3" />
        </g>

        {/* Cuadrado superior derecho superpuesto sobre los cuadros cercanos */}
        <g filter={`url(#${shadowId})`}>
          <g clipPath={`url(#${clipRightSquare})`}>
            <rect {...rightTopSquare} fill="#081326" />
            <image
              href={currentSrc}
              x="14"
              y="10"
              width="252"
              height="372"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <rect {...rightTopSquare} rx="2" fill="none" stroke="#fbfdfe" strokeWidth="2.2" />
        </g>

        {/* Etiqueta YO (avatar) / TU (fotografía) justo en el corte horizontal del cuadro central */}
        <g
          onClick={() => altPhotoUrl && setShowAlt((prev) => !prev)}
          style={{ cursor: altPhotoUrl ? 'pointer' : 'default' }}
        >
          <line x1="92" y1="162" x2="122" y2="162" stroke="rgba(251, 253, 254, 0.7)" strokeWidth="1.2" />
          <line x1="158" y1="162" x2="188" y2="162" stroke="rgba(251, 253, 254, 0.7)" strokeWidth="1.2" />
          <rect
            x="124"
            y="154"
            width="32"
            height="16"
            rx="3"
            fill="rgba(8, 19, 38, 0.92)"
            stroke="#fbfdfe"
            strokeWidth="1.2"
          />
          <text
            x="140"
            y="165.5"
            textAnchor="middle"
            fill="#fbfdfe"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            {modeLabel}
          </text>
        </g>
      </svg>

      {altPhotoUrl && (
        <button
          type="button"
          className={styles.switchPhotoBtn}
          onClick={() => setShowAlt((prev) => !prev)}
          title="Alternar avatar (YO) / fotografía (TU)"
          aria-label="Alternar entre avatar (YO) y fotografía (TU)"
        >
          <RefreshCw size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
