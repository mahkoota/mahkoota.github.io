// Lemari raja: gambar diganti sesudah gambar barunya siap. Juga menandai tombol download yang cocok dengan alat pengunjung.
(function () {
  var lemari = document.getElementById('lemari'), rupa = document.getElementById('rupa'), minta = '', urut = ['kendaraan', 'baju', 'senjata'];
  var awal = { kendaraan: 'kuda', baju: 'lurik', senjata: 'pedangemas' };
  urut.forEach(function (n) { lemari.elements[n].value = awal[n]; });
  function alamat(ubah, isi) { return 'aset/dandan/' + urut.map(function (n) { return n === ubah ? isi : lemari.elements[n].value; }).join('-') + '.webp'; }
  lemari.addEventListener('change', function () {
    var g = new Image(), a = minta = alamat();
    g.onload = function () { if (a !== minta) return; rupa.src = a; rupa.classList.remove('ganti'); void rupa.offsetWidth; rupa.classList.add('ganti'); };
    g.src = a;
  });
  lemari.addEventListener('pointerover', function (e) { var l = e.target.closest('label'), r = l && l.querySelector('input'); if (r && !r.checked && e.pointerType === 'mouse') new Image().src = alamat(r.name, r.value); });
  lemari.addEventListener('submit', function (e) { e.preventDefault(); });
  var u = navigator.userAgent, alat = /Android/.test(u) ? 4 : /Windows/.test(u) ? 1 : /Macintosh/.test(u) ? 2 : /Linux/.test(u) ? 3 : 0;
  if (alat) document.querySelector('.unduh').classList.add('alat-' + alat);
}());
