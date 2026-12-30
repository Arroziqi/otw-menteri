import type { ReactNode } from 'react';

/** Panel yang membuka dan menutup dengan animasi tinggi. Saat tertutup isinya tidak bisa difokus. */
export function Lipat({ buka, children }: {
  buka: boolean;
  children: ReactNode;
}) {
  return (
    <div className="lipat" data-buka={buka || undefined} inert={!buka}>
      <div>{children}</div>
    </div>
  );
}
