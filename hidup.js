// Latar bergerak (rekaman kampung dari game) dan gerak saat bagian terlihat. Tanpa berkas ini gambar diamnya tetap tampil.
(function () {
  var diam = matchMedia('(prefers-reduced-motion: reduce)').matches, hemat = navigator.connection && navigator.connection.saveData;
  if (diam || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('siap');
  var tampil = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('tampak'); tampil.unobserve(x.target); } }); }, { threshold: 0.3 });
  document.querySelectorAll('.jalan, .room').forEach(function (x) { tampil.observe(x); });
  if (hemat) return;
  var hp = matchMedia('(max-width: 700px)').matches;
  function mulai() {
    var lihat = new IntersectionObserver(function (e) {
      e.forEach(function (x) {
        var v = x.target;
        if (!x.isIntersecting) { v.pause(); return; }
        if (!v.src) { v.src = hp ? v.dataset.hp : v.dataset.lebar; v.addEventListener('playing', function () { v.classList.add('main'); }, { once: true }); }
        v.muted = true; var p = v.play(); if (p) p.catch(function () {});
      });
    }, { rootMargin: '120px' });
    document.querySelectorAll('.latar').forEach(function (v) { lihat.observe(v); });
  }
  if (document.readyState === 'complete') mulai(); else addEventListener('load', mulai);
}());
