// Tata letak tangga melingkar, dipakai adegan 3D dan pengganti statisnya.
export interface Anak { modul: string; judul: string; href?: string; selesai: boolean }
export const posisi = (i: number): [number, number, number] => {
  const sudut = i * 0.72;
  return [Math.cos(sudut) * 2.1, i * 0.34 - 1.7, Math.sin(sudut) * 2.1];
};
