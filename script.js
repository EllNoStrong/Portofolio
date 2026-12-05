// SCRIPT.JS - preloader, efek mengikuti kursor, animasi scroll, lightbox foto.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
$('#yr').textContent = new Date().getFullYear();

// ===== INTRO KAMERA: hitung 0-100, fokus mengunci, rana terbuka =====
const num = $('#num'), loader = $('#loader'), vf = $('#vf');
let t0;
const tick = t => {
  t0 ??= t;
  const p = Math.min((t - t0) / 2400, 1);
  num.textContent = Math.round(p * 100);
  if (p > .88) vf.classList.add('lock');          // fokus mengunci (kotak jadi hijau tosca)
  if (p < 1) return requestAnimationFrame(tick);
  loader.classList.add('shot');                   // kilatan rana
  setTimeout(() => {
    loader.classList.add('done');                 // rana terbuka ke atas dan bawah
    document.body.classList.replace('loading', 'loaded');
    setTimeout(() => loader.remove(), 1300);
  }, 300);
};
requestAnimationFrame(tick);

// ===== HERO & KURSOR: foto dan nama bergerak mengikuti mouse =====
const hero = $('#hero'), cur = $('#cursor');
addEventListener('pointermove', e => {
  hero.style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3));
  hero.style.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(3));
  cur.style.left = e.clientX + 'px';
  cur.style.top = e.clientY + 'px';
  cur.classList.add('on');
  cur.classList.toggle('big', !!e.target.closest('a, .work, button'));
});
document.addEventListener('pointerleave', () => cur.classList.remove('on'));

// ===== MUNCUL HALUS SAAT DI-SCROLL =====
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));
$$('.work').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 3) * .1 + 's'; io.observe(el); });

// ===== PRATINJAU WEBSITE (iframe diskalakan sesuai lebar kotak) =====
const fit = () => $$('.screen').forEach(s => { $('iframe', s).style.transform = 'scale(' + s.clientWidth / 1280 + ')'; });
addEventListener('resize', fit);
fit();

// ===== FOTO KOSONG & LIGHTBOX =====
const lb = $('#lb'), lbc = $('#lbc');
$$('.work').forEach(w => {
  const img = $('img', w);
  img.addEventListener('error', () => { w.dataset.missing = img.getAttribute('src'); img.remove(); w.classList.add('empty'); });
  w.addEventListener('click', () => {
    if (!$('img', w)) return;
    lbc.innerHTML = '<img src="' + img.src + '" alt="' + img.alt + '">';
    lb.showModal();
  });
});
lb.addEventListener('click', e => { if (!e.target.closest('img')) lb.close(); });
lb.addEventListener('close', () => { lbc.innerHTML = ''; });

// ===== TOOLKIT: hitung jumlah tool otomatis =====
$('#tkcount').textContent = $$('.tool').length + ' tools · ' + $$('.tk-row').length + ' disciplines';
