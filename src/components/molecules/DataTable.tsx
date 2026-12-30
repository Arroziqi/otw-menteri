import { TeksRumus } from '../atoms/TeksRumus';
import type { Tabel } from '../../lib/types';
/** Tabel yang bisa digulir mendatar di layar sempit. `kolom` berisi judul, `baris` berisi sel. */
export const DataTable = ({ kolom, baris }: Tabel) => (
  <div className="tabel-bungkus">
    <table>
      <thead><tr>{kolom.map((k) => <th key={k}><TeksRumus teks={k} /></th>)}</tr></thead>
      <tbody>{baris.map((b, i) => <tr key={i}>{b.map((c, j) => <td key={j}><TeksRumus teks={c} /></td>)}</tr>)}</tbody>
    </table>
  </div>
);
