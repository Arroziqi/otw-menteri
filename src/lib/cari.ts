/** Semua kata kunci harus ada di teks; huruf besar/kecil diabaikan. */
export function cocok(teks: string, kunci: string) {
  const t = teks.toLowerCase();
  return kunci.toLowerCase().split(/\s+/).every((k) => t.includes(k));
}
