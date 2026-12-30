import type { ReactNode } from 'react';

/** Gulungan kertas: wadah daftar padat dengan ujung tergulung di atas dan bawah. */
export const Gulungan = ({ children }: {
  /** Biasanya deretan `BarisRingkas`. */
  children: ReactNode;
}) => (
  <div className="gulungan">
    <div className="ringkas">{children}</div>
  </div>
);
