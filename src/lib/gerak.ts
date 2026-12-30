import { flushSync } from 'react-dom';

/** Ganti isi dengan animasi keluar lalu masuk. `arah` 1 = bergeser ke kiri, -1 = ke kanan. */
export function ganti(el: HTMLElement | null, ubah: () => void, arah: 1 | -1 = 1) {
  if (!el?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return ubah();
  el.getAnimations().forEach((a) => a.cancel());
  const keluar = el.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: `${-14 * arah}px 0` }], { duration: 130, easing: 'ease-in', fill: 'forwards' });
  keluar.onfinish = () => {
    flushSync(ubah);
    keluar.cancel();
    el.animate([{ opacity: 0, translate: `${18 * arah}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'ease-out' });
  };
}
