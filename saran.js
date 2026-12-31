// Mengecilkan gambar sebelum dikirim, dan mengirim tanpa pindah halaman. Tanpa berkas ini form tetap bisa dikirim.
(function () {
  var form = document.getElementById('saran'), pilih = form.elements['gambar[]'], daftar = document.getElementById('pratinjau');
  var galat = document.getElementById('galat'), tombol = form.querySelector('button'), label = tombol.querySelector('b');
  var SISI = 2000, gambar = [], giliran = 0, siap = Promise.resolve();

  function buka(berkas) {
    return new Promise(function (ya, tidak) {
      createImageBitmap(berkas, { imageOrientation: 'from-image' }).then(function (b) {
        var s = Math.min(1, SISI / Math.max(b.width, b.height)), k = document.createElement('canvas');
        k.width = Math.max(1, Math.round(b.width * s)); k.height = Math.max(1, Math.round(b.height * s));
        var c = k.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, k.width, k.height); c.drawImage(b, 0, 0, k.width, k.height); b.close();
        k.toBlob(function (isi) { if (isi) ya({ isi: isi, kanvas: k }); else tidak(); }, 'image/jpeg', 0.9);
      }, tidak);
    });
  }
  pilih.addEventListener('change', function () {
    var ini = ++giliran, berkas = Array.prototype.slice.call(pilih.files);
    gambar = []; daftar.textContent = ''; galat.textContent = berkas.length > 3 ? 'Paling banyak 3 gambar. Yang dipakai 3 pertama.' : '';
    siap = berkas.slice(0, 3).reduce(function (p, f) {
      return p.then(function () { return buka(f); }).then(function (g) {
        if (ini !== giliran) return;
        gambar.push(g.isi); var li = document.createElement('li'); g.kanvas.setAttribute('role', 'img'); g.kanvas.setAttribute('aria-label', f.name); li.append(g.kanvas); daftar.append(li);
      }, function () { if (ini === giliran) galat.textContent = f.name + ' tidak bisa dibuka. Pakai JPG, PNG, atau WebP.'; });
    }, Promise.resolve());
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (tombol.disabled) return;
    tombol.disabled = true; label.textContent = 'Mengirim…'; galat.textContent = '';
    siap.then(function () {
      var data = new FormData(form); data.delete('gambar[]'); data.append('js', '1');
      gambar.forEach(function (g, i) { data.append('gambar[]', g, 'gambar-' + (i + 1) + '.jpg'); });
      return fetch(form.action, { method: 'POST', body: data, credentials: 'omit' });
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) throw new Error(j.message);
      var k = document.getElementById('terkirim');
      if (j.gagal) k.textContent = 'Terima kasih! Pesanmu sudah sampai, tapi ' + j.gagal + ' gambar gagal disimpan.';
      form.hidden = true; k.classList.add('tampil'); k.focus();
    }).catch(function (x) {
      galat.textContent = x instanceof TypeError || x instanceof SyntaxError || !x.message ? 'Belum terkirim. Periksa internetmu, lalu coba lagi. Pesanmu masih ada di sini.' : x.message;
    }).then(function () { tombol.disabled = false; label.textContent = 'Kirim'; });
  });
}());
