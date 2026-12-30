// Muncul saat digulir. Memakai Web Animations (tanpa mengubah class) supaya tidak bentrok dengan React,
// dan hanya untuk elemen di bawah layar: tanpa skrip ini semuanya tetap terlihat.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.querySelector('[data-tenang]')) {
  const io = new IntersectionObserver((daftar) => {
    for (const e of daftar) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      e.target.animate([{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { duration: 450, easing: 'ease-out' });
    }
  });
  for (const el of document.querySelectorAll('main .kartu')) if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
}
