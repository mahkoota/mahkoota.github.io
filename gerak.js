// Hanya memutar rekaman saat terlihat. Tanpa berkas ini halaman tetap utuh.
(function () {
  var film = document.getElementById('film'), tombol = document.getElementById('putar');
  // Berhenti kalau pemain memilihnya, meminta gerak dikurangi, atau sedang hemat data.
  var tahan = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  function tulis() { tombol.className = film.paused ? '' : 'jalan'; tombol.setAttribute('aria-label', film.paused ? 'Putar rekaman' : 'Jeda rekaman'); }
  film.addEventListener('play', tulis);
  film.addEventListener('pause', tulis);
  function putar() { var p = film.play(); if (p) p.catch(tulis); }
  tombol.addEventListener('click', function () { tahan = !film.paused; if (tahan) film.pause(); else putar(); });
  new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) film.pause(); else if (!tahan) putar();
  }, { threshold: 0.35 }).observe(film);
}());
