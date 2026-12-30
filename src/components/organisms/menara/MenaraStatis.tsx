import type { Anak } from './posisi';

/** Pengganti tanpa WebGL atau selagi adegan 3D dimuat: tangga datar SVG. */
export const MenaraStatis = ({ anak }: { anak: Anak[] }) => (
  <svg viewBox="0 0 300 220" className="menara-statis" aria-hidden="true">
    {anak.map((a, i) => (
      <g key={a.modul} transform={`translate(${20 + i * (240 / Math.max(1, anak.length))} ${178 - i * 13})`}>
        <rect width="26" height={24 + i * 13} rx="5" fill={a.selesai ? '#fbbf24' : a.href ? '#a5b4fc' : '#ffffff33'} />
      </g>
    ))}
    <path className="kilau" transform="translate(262 30) scale(1.8)" d="M0-9C1-3 3-1 9 0 3 1 1 3 0 9-1 3-3 1-9 0-3-1-1-3 0-9z" fill="#fde68a" />
  </svg>
);
