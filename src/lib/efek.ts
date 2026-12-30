// Paralaks latar dan kartu/buku yang miring mengikuti penunjuk. Hanya mengubah variabel CSS.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const akar = document.documentElement.style;
  const gulir = () => akar.setProperty('--sy', String(Math.round(scrollY)));
  addEventListener('scroll', gulir, { passive: true });
  gulir();
  let lama: HTMLElement | null = null;
  const lepas = () => { lama?.style.removeProperty('--rx'); lama?.style.removeProperty('--ry'); lama = null; };
  addEventListener('pointermove', (e) => {
    akar.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
    akar.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    const el = e.pointerType === 'mouse' ? (e.target as Element).closest<HTMLElement>('[data-miring]') : null;
    if (el !== lama) lepas();
    if (!el) return;
    lama = el;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--rx', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  }, { passive: true });
  document.addEventListener('pointerleave', lepas);
}
