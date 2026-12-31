// Tambahan untuk pemilih medan: dadu acak, geser di layar sentuh, dan gambar tetangga disiapkan lebih dulu.
// Tanpa berkas ini medan tetap bisa dipilih.
(function () {
  var pilihan = Array.prototype.slice.call(document.querySelectorAll('.jelajah > input'));
  var panggung = document.querySelector('.panggung'), dadu = document.getElementById('acak'), mulai = null;
  function kini() { return pilihan.findIndex(function (r) { return r.checked; }); }
  function siapkan(i) {
    var g = panggung.children[(i + pilihan.length) % pilihan.length].querySelector('img');
    if (g.dataset.siap) return;
    g.dataset.siap = 1; var s = new Image(); s.sizes = g.sizes; s.srcset = g.srcset;
  }
  function buka(i) { var r = pilihan[(i + pilihan.length) % pilihan.length]; r.checked = true; siapkan(i + 1); siapkan(i - 1); }
  pilihan.forEach(function (r, i) {
    r.addEventListener('change', function () { siapkan(i + 1); siapkan(i - 1); });
    document.querySelector('label[for="' + r.id + '"]').addEventListener('pointerenter', function () { siapkan(i); });
  });
  // Pilihan aslinya tidak ikut posisi halaman, jadi untuk pemakai keyboard petaknya yang dibawa ke layar.
  Array.prototype.forEach.call(document.querySelectorAll('.pilih input, .jelajah > input, .pasang > input'), function (r) {
    r.addEventListener('focus', function () { if (r.matches(':focus-visible')) document.querySelector('label[for="' + r.id + '"]').scrollIntoView({ block: 'nearest' }); });
  });
  dadu.hidden = false;
  dadu.addEventListener('click', function () { buka(kini() + 1 + Math.floor(Math.random() * (pilihan.length - 1))); });
  panggung.addEventListener('touchstart', function (e) { mulai = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  panggung.addEventListener('touchend', function (e) {
    if (!mulai) return;
    var x = e.changedTouches[0].clientX - mulai[0], y = e.changedTouches[0].clientY - mulai[1]; mulai = null;
    if (Math.abs(x) > 45 && Math.abs(x) > 1.5 * Math.abs(y)) buka(kini() + (x < 0 ? 1 : -1));
  });
}());
