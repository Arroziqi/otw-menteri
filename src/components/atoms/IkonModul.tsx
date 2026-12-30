// Ikon buatan sendiri, satu per modul. Sengaja tanpa lambang negara.
const JALUR: Record<string, string> = {
  '01': 'M7 4h11v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2h9v2M7 4a2 2 0 0 0-2 2v10M10 8h5M10 12h5',
  '02': 'M12 3l8.5 6.2-3.2 10H6.7l-3.2-10zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  '03': 'M12 6c-2-1.5-5-2-9-1v13c4-1 7-.5 9 1 2-1.500 5-2 9-1V5c-4-1-7-.5-9 1zM12 6v13',
  '04': 'M6 3h8l4 4v14H6zM14 3v4h4M9 11h6M9 14h6M9 17h4',
  '05': 'M3 9l9-5 9 5zM5 11v7M9.5 11v7M14.5 11v7M19 11v7M3 20h18',
  '06': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  '07': 'M12 3c1 3 5 4 5 8a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2 1.500 2C10 7 11 5 12 3zM10.500 16h3L13 21h-2z',
  '08': 'M12 4v16M7 20h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z',
  '09': 'M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6zM8.500 12l2.500 2.500 4.500-5',
  '10': 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11v2',
};
/** Ikon modul TWK buatan sendiri (SVG). */
export const IkonModul = ({ modul }: {
  /** Nomor modul `01`–`10`; nilai lain memakai ikon sasaran. */
  modul: string;
}) => (
  <span className="ikon" data-warna={(Number(modul) || 0) % 4} aria-hidden="true">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={JALUR[modul] ?? JALUR.target} />
    </svg>
  </span>
);
