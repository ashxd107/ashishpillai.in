(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  // nav border once scrolled
  const nav = $('.nav');
  const onScroll = () => nav && nav.classList.toggle('sc', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // soft fade between pages
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = a.getAttribute('href');
    if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => location.href = href, 320);
  });
  addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });

  // lightbox for slides
  const lb = $('#lb');
  if (lb) {
    const imgs = $$('.slide img'), big = $('img', lb), cnt = $('.cnt', lb);
    let i = 0, last = null;
    const show = n => {
      i = (n + imgs.length) % imgs.length;
      big.style.opacity = 0;
      setTimeout(() => { big.src = imgs[i].src; big.alt = imgs[i].alt; big.style.opacity = 1; }, 120);
      cnt.textContent = `${String(i + 1).padStart(2, '0')} / ${String(imgs.length).padStart(2, '0')}`;
    };
    const open = n => { last = document.activeElement; show(n); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('.x', lb).focus(); };
    const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; last && last.focus(); };
    $$('.slide').forEach((s, n) => { s.addEventListener('click', () => open(n)); s.addEventListener('keydown', e => { if (e.key === 'Enter') open(n); }); });
    $('.x', lb).onclick = close;
    $('.pv', lb).onclick = () => show(i - 1);
    $('.nx', lb).onclick = () => show(i + 1);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
    });
    let sx = 0;
    lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
  }
})();
