import type { Sumber } from '../../lib/types';
/** Daftar sumber bernomor; tiap butir punya jangkar `#sumber-<id>`. */
export const SourceList = ({ sumber }: { sumber: Sumber[] }) => (
  <ol>
    {sumber.map((s) => (
      <li key={s.id} id={`sumber-${s.id}`} value={s.id}>
        <a href={s.url} rel="noreferrer">{s.judul}</a> <small>(diakses {s.diakses})</small>
      </li>
    ))}
  </ol>
);
