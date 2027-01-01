// Pemain mendarat di sini sesudah memilih akun Google. Kodenya diserahkan ke server game, lalu pemain kembali ke game.
(function () {
  var KATA = {
    id: ['Sebentar\u2026', 'Sedang memasukkan akunmu.', 'Kamu sudah masuk', 'Kembali ke game. Halaman ini boleh ditutup.', 'Kembali ke game', 'Ini gamemu?', 'Game di {0} minta masuk dengan akun ini. Lanjutkan hanya kalau angka di game sama:', 'Ya, angkanya sama', 'Belum berhasil masuk', 'Kembali ke game, lalu tekan Masuk dengan Google sekali lagi.', 'Tidak tersambung', 'Cek internetmu, lalu coba lagi.', 'Coba lagi', 'perangkat lain'],
    en: ['One moment\u2026', 'Signing you in.', 'You are signed in', 'Go back to the game. You can close this page.', 'Back to the game', 'Is this your game?', 'The game on {0} wants to sign in with this account. Continue only if the game shows the same number:', 'Yes, the same number', 'Sign-in did not work', 'Go back to the game and press Sign in with Google again.', 'No connection', 'Check your internet, then try again.', 'Try again', 'another device'],
    ms: ['Sebentar\u2026', 'Akaun anda sedang dilog masuk.', 'Anda sudah log masuk', 'Kembali ke permainan. Halaman ini boleh ditutup.', 'Kembali ke permainan', 'Ini permainan anda?', 'Permainan di {0} mahu log masuk dengan akaun ini. Teruskan hanya jika nombor dalam permainan sama:', 'Ya, nombornya sama', 'Log masuk belum berjaya', 'Kembali ke permainan, kemudian tekan Log masuk dengan Google sekali lagi.', 'Tiada sambungan', 'Semak internet anda, kemudian cuba lagi.', 'Cuba lagi', 'peranti lain'],
    zh: ['请稍候\u2026', '正在登录。', '登录成功', '请返回游戏。可以关闭此页面。', '返回游戏', '这是你的游戏吗？', '{0} 上的游戏想用此账号登录。只有游戏里显示相同数字时才继续：', '是，数字相同', '登录未成功', '请返回游戏，再按一次“使用 Google 登录”。', '无法连接', '请检查网络后重试。', '重试', '其他设备'],
    ja: ['お待ちください\u2026', 'ログインしています。', 'ログインしました', 'ゲームに戻ってください。このページは閉じてかまいません。', 'ゲームに戻る', 'あなたのゲームですか？', '{0} のゲームがこのアカウントでログインしようとしています。ゲームに同じ数字が出ている場合だけ続けてください：', 'はい、同じ数字です', 'ログインできませんでした', 'ゲームに戻り、もう一度「Google でログイン」を押してください。', '接続できません', 'インターネットを確認して、もう一度お試しください。', 'もう一度', '別の端末']
  };
  var q = new URLSearchParams(location.search), b = (navigator.languages || [navigator.language || 'en']).map(function (x) { return x.slice(0, 2).toLowerCase(); }).map(function (x) { return x === 'in' ? 'id' : x; });
  var k = KATA[b.filter(function (x) { return KATA[x]; })[0] || 'en'], el = function (i) { return document.getElementById(i); }, kirim = { apa: 'google', state: q.get('state') || '', code: q.get('code') || '' };
  document.documentElement.lang = b.filter(function (x) { return KATA[x]; })[0] || 'en';
  history.replaceState(null, '', location.pathname);   // kodenya tidak tinggal di alamat dan riwayat

  function tampil(keadaan, judul, teks, angka, game, tombol, jalan) {
    document.body.dataset.keadaan = keadaan;
    el('judul').textContent = judul; el('teks').textContent = teks; el('angka').textContent = angka || ''; el('angka').hidden = !angka;
    el('game').hidden = !(game && /Android/i.test(navigator.userAgent)); el('game').querySelector('b').textContent = k[4];
    var y = el('yakin'); y.hidden = !tombol; y.querySelector('b').textContent = tombol || ''; y.onclick = jalan || null;
  }
  function antar() {
    tampil('tunggu', k[0], k[1]);
    fetch(el('isi').dataset.pintu, { method: 'POST', body: new URLSearchParams(kirim), credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      if (j.hasil === 'done') return tampil('masuk', k[2], k[3], '', true);
      if (j.hasil === 'ask') return tampil('tanya', k[5], k[6].replace('{0}', j.perangkat || k[13]), j.nomor, false, k[7], function () { kirim.yakin = '1'; antar(); });
      tampil('gagal', k[8], k[9], '', true);
    }).catch(function () { tampil('gagal', k[10], k[11], '', false, k[12], antar); });
  }
  antar();
})();
