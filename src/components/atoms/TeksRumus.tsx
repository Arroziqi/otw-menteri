import { pecahRumus } from '../../lib/rumus';

/** Teks soal dan materi: `x^2` jadi pangkat, `akar(…)` jadi √(…). */
export const TeksRumus = ({ teks }: {
  /** Teks apa adanya dari JSON. */
  teks: string;
}) => <>{pecahRumus(teks).map((p, i) => (p.pangkat ? <sup key={i}>{p.teks}</sup> : p.teks))}</>;
