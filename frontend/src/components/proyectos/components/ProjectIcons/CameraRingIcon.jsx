import { useId } from 'react';

const CX = 24;
const CY = 24;
const RING_RADIUS = 18.5;

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

// 11 segmentos alrededor del anillo (de ~118° hasta ~352° en sentido horario)
const RING_SEGMENTS = [
  { start: 118, end: 132, opacity: 0.68 },
  { start: 139, end: 153, opacity: 0.78 },
  { start: 160, end: 174, opacity: 0.88 },
  { start: 181, end: 195, opacity: 0.96 },
  { start: 202, end: 216, opacity: 1.0 },
  { start: 223, end: 237, opacity: 1.0 },
  { start: 244, end: 258, opacity: 0.95 },
  { start: 265, end: 279, opacity: 0.88 },
  { start: 286, end: 300, opacity: 0.8 },
  { start: 307, end: 321, opacity: 0.72 },
  { start: 328, end: 342, opacity: 0.64 },
];

export function CameraRingIcon({ size = 44, ...props }) {
  const maskId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <mask id={maskId}>
          <rect x="16.5" y="16.5" width="15" height="15" rx="3.6" fill="#ffffff" />
          <circle cx="24" cy="24" r="3.9" fill="none" stroke="#000000" strokeWidth="1.6" />
          <circle cx="19.9" cy="19.9" r="1.05" fill="#000000" />
        </mask>
      </defs>

      {/* Arco continuo superior derecho */}
      <path
        d={describeArc(CX, CY, RING_RADIUS, 4, 110)}
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="butt"
        opacity="0.56"
      />

      {/* Segmentos del anillo */}
      {RING_SEGMENTS.map((seg) => (
        <path
          key={seg.start}
          d={describeArc(CX, CY, RING_RADIUS, seg.start, seg.end)}
          stroke="currentColor"
          strokeWidth="4.6"
          strokeLinecap="butt"
          opacity={seg.opacity}
        />
      ))}

      {/* Cámara central con lente y visor recortados */}
      <rect
        x="16.5"
        y="16.5"
        width="15"
        height="15"
        rx="3.6"
        fill="currentColor"
        opacity="0.92"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
