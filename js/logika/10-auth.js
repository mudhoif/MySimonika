/* =====================================================================
 * SIMONIKA — AUTENTIKASI, BOOT, AKSES AKUN, IMPERSONATE, MANAJEMEN AKUN
 * PRD §5.1 (FR-AUTH-01..05)
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};

CC.cariUser = function (username) {
  var u = String(username || '').trim().toLowerCase();
  return CC.semua('Users').filter(function (r) { return String(r.username).toLowerCase() === u; })[0] || null;
};
CC.sandiKuat = function (s) { s = String(s || ''); return s.length >= 8 && /\d/.test(s) && /[A-Za-z]/.test(s); };
CC.sandiAcak = function () { var s = CC.env.acak(8, 'abcdefghjkmnpqrstuvwxyz23456789'); return /\d/.test(s) && /[a-z]/.test(s) ? s : CC.sandiAcak(); };
CC.aturSandi = function (row, sandi) { var salt = CC.env.uuid(); row.salt = salt; row.hash_sandi = CC.env.hash(sandi, salt); return row; };

/* Profil "me" dari user + data induk */
CC.profilSaya = function (u) {
  var me = { id: u.id, nama: u.nama, role: u.role, roles: u.roles, sub: u.sub, ref: u.ref, imp: u.imp ? { nama: u.imp.n } : null,
    peranLabel: (CC.PERAN[u.role] || {}).label, badge: (CC.PERAN[u.role] || {}).badge };
  if (CC.PEGAWAI_ROLES.indexOf(u.role) >= 0) {
    var p = CC.mPegawai()[u.ref];
    if (p) { me.nama = p.nama || me.nama; me.nip = p.NIP; me.nuptk = p.NUPTK; me.jabatan = p.jabatan; me.foto = p.foto_id; me.kategori = p.kategori; me.tgl_lahir = p.tgl_lahir; }
    if (u.role === 'GR' && u.sub.length) me.badge = u.sub.filter(function (s) { return s !== 'GURU' && (CC.BIDANG_WK.indexOf(s) < 0 || s === 'KESISWAAN'); }).concat(['GURU']).join(' / ');
  } else if (u.role === 'SW') {
    var s = CC.mSiswa()[u.ref];
    if (s) { me.nama = s.nama; me.nis = s.NIS; me.nisn = s.NISN; me.kelas = CC.nKelas(s.kelas); me.id_kelas = s.kelas; me.foto = s.foto_id; me.qr = CC.qrSiswa(s); }
  } else if (u.role === 'OT') {
    me.anak = CC.anakOrtu(u).map(function (nis) { var s = CC.mSiswa()[nis] || {}; return { nis: nis, nama: s.nama || nis, kelas: CC.nKelas(s.kelas), id_kelas: s.kelas, foto: s.foto_id }; });
  }
  if (u.role === 'WK') { me.bidang = CC.bidangWK(u); me.peranLabel = CC.labelPeran(u); me.badge = me.bidang.indexOf('KURIKULUM') >= 0 ? 'ADMIN UTAMA (' + me.peranLabel.toUpperCase() + ')' : me.peranLabel.toUpperCase(); }
  if (u.role === 'TU') { me.peranLabel = CC.labelPeran(u); me.kepalaTU = CC.kepalaTU(u); me.bendahara = CC.bendahara(u); if (me.peranLabel !== 'Tata Usaha') me.badge = me.peranLabel.toUpperCase(); }
  me.penilai = CC.penilaiKinerja(u);
  return me;
};
/* QR kartu siswa: S.<NIS>.<hmac8> — statis, dapat dicabut dengan mengganti qr_token */
CC.qrSiswa = function (s) { return 'SMNS.' + s.NIS + '.' + CC.env.hmac('S|' + s.NIS + '|' + (s.qr_token || ''), 'QR').slice(0, 10); };
CC.bacaQrSiswa = function (kode) {
  var m = String(kode || '').trim().match(/^SMNS\.([^.]+)\.([A-Za-z0-9_-]{10})$/); if (!m) return null;
  var s = CC.mSiswa()[m[1]]; if (!s) return null;
  return CC.samaAman(CC.qrSiswa(s), m[0]) ? s : null;
};

CC.menuUntuk = function (u) {
  return CC.MENU.filter(function (m) { return CC.punya(u, m.roles, m.sub) || (m.wk && u.role === 'WK' && m.wk.some(function (s) { return u.sub.indexOf(s) >= 0; })); }).map(function (m) {
    var o = { id: m.id, label: m.label, ikon: m.ikon, tag: m.tag || '', badge: m.badge || '', grup: m.grup };
    if (m.id === 'dashboard' && CC.EKSEKUTIF.indexOf(u.role) >= 0) o.label = 'Dashboard Eksekutif';
    if (m.id === 'absen' && (u.role === 'GR' || u.role === 'TU')) o.label = 'Absen & Presensi Saya';
    if (m.id === 'data-pegawai' && u.role === 'KY') o.label = 'Data Guru & Tendik';
    return o;
  });
};

CC.badgeUntuk = function (u) {
  var b = {}, n = function (arr) { return arr.length; }, rl = u.role;
  try {
    if (rl === 'SA' || CC.wakaKurikulum(u)) b.jurnal = n(CC.semua('Jurnal_KBM').filter(function (j) { return j.status === 'Diajukan'; }));
    else if (rl === 'GR') b.jurnal = n(CC.semua('Jurnal_KBM').filter(function (j) { return j.NIP === u.ref && j.status === 'Ditolak'; }));
    if (rl === 'KS' || rl === 'SA') b.sp = n(CC.semua('SP').filter(function (s) { return s.status === 'Diajukan'; }));
    if (CC.penilaiKinerja(u)) {   /* pimpinan: yang menunggu penilaian, kecuali milik sendiri */
      b.skp = n(CC.semua('SKP').filter(function (s) { return (s.status === 'Diajukan' || s.status === 'Dinilai') && String(s.NIP) !== u.ref; }));
      b.inovasi = n(CC.semua('Inovasi').filter(function (s) { return s.status === 'Diajukan' && String(s.NIP) !== u.ref; }));
    } else if (rl === 'GR' || rl === 'TU') {
      b.skp = n(CC.semua('SKP').filter(function (s) { return s.NIP === u.ref && s.status === 'Draft'; }));
    }
    if (['SA', 'KS', 'WK', 'TU', 'GR'].indexOf(rl) >= 0) b.siswa = rl === 'GR' ? (CC.lingkupNIS(u) || CC.siswaAktif()).length : CC.siswaAktif().length;
    if (CC.isSub(u, 'KESISWAAN')) b.sp = n(CC.semua('Poin_Rekap').filter(function (p) { return CC.num(p.total_poin) >= CC.cfgNum('BATAS_POIN') && !p.level_sp_terakhir; }));
    if (rl === 'GR') b.quran = n(CC.saringNIS(u, CC.semua('AlquranKU'), 'NIS').filter(function (a) { return a.status === 'Menunggu'; }));
    if (rl === 'SW') { var hari = CC.wib().tgl; b.quranTag = CC.semua('AlquranKU').some(function (a) { return a.NIS === u.ref && a.tanggal === hari; }) ? '' : 'Belum Tadarus'; }
    if (['SA', 'KS', 'WK', 'KY', 'PP', 'GR', 'TU'].indexOf(rl) >= 0) b.berkas = n(CC.semua('BerkasKu').filter(function (r) { return CC.bolehBacaBerkas({ u: u }, r); }));
    if (CC.isBK && CC.isBK(u)) b.konseling = n(CC.semua('Konsultasi').filter(function (k) { return k.baru_untuk === 'BK' && !CC.konsulTutup(k); }));
    else if (rl === 'SW' || rl === 'OT') b.konseling = n(CC.semua('Konsultasi').filter(function (k) { return k.id_user === u.id && k.baru_untuk === 'PENGAJU'; }));
    if (rl === 'TU' || rl === 'SA') { var g = {}; CC.semua('Pembayaran').forEach(function (p) { if (p.status === 'Menunggu') g[p.grup_bayar] = 1; }); b.infak = Object.keys(g).length; }
    if (rl === 'OT' || rl === 'SW') { var nis = rl === 'SW' ? [u.ref] : CC.anakOrtu(u); b.infak = n(CC.semua('Tagihan').filter(function (t) { return nis.indexOf(String(t.NIS)) >= 0 && (t.status === 'Belum Bayar' || t.status === 'Terlambat'); })); }
    if (rl === 'SA' || rl === 'KS' || rl === 'TU') b.ultah = CC.ultahDalam(0).length;
  } catch (e) { /* badge tidak boleh menggagalkan boot */ }
  return b;
};

CC.settingPublik = function () { var o = {}; CC.SETTING_PUBLIK.forEach(function (k) { o[k] = CC.cfg(k); }); return o; };

/* ---------- Aksi ---------- */
/* Login TIDAK memakai kunci tulis: verifikasi sandi berjalan paralel; catatan Sesi_Login & last_login di-flush singkat sesudahnya */
CC.baca('auth.login', null, function (ctx, p) {
  var uname = CC.str(p.username).toLowerCase(), kunciGagal = 'gagal_' + uname;
  if (!uname || !p.sandi) throw CC.galat('VALIDATION', 'Username dan sandi wajib diisi.', { username: !uname ? 'Wajib' : null, sandi: !p.sandi ? 'Wajib' : null });
  if (CC.env.hitung(kunciGagal, 0) >= 5) throw CC.galat('RATE_LIMIT', 'Terlalu banyak percobaan gagal. Coba lagi 15 menit lagi.');
  var user = CC.cariUser(uname), darurat = false;
  if (!user && CC.env.darurat && CC.env.darurat(uname, p.sandi)) { user = { id: 'darurat', username: 'darurat', nama: 'Akses Darurat', role: 'SA', sub_role: '', ref_id: '', status: 'aktif' }; darurat = true; }
  var cocok = darurat || (user && user.salt && CC.samaAman(CC.env.hash(p.sandi, user.salt), user.hash_sandi));
  if (!cocok) {
    CC.env.hitung(kunciGagal, 900);
    CC.env.db.append('Sesi_Login', [{ id: CC.id('LGN'), waktu: CC.wib().iso, user: uname, peran: '', hasil: 'GAGAL', ua: ctx.ua }]);
    throw CC.galat('AUTH_FAILED', 'Username atau sandi salah.');
  }
  if (String(user.status || 'aktif') !== 'aktif') throw CC.galat('AUTH_FAILED', 'Akun Anda dinonaktifkan. Hubungi Admin.');
  CC.env.reset(kunciGagal);
  var token = CC.buatToken(user);
  if (!darurat) CC.env.db.update('Users', user.id, { last_login: CC.wib().iso });
  CC.env.db.append('Sesi_Login', [{ id: CC.id('LGN'), waktu: CC.wib().iso, user: user.username, peran: CC.daftar(user.role)[0], hasil: 'OK', ua: ctx.ua }]);
  return { token: token, wajibGanti: CC.ya(user.wajib_ganti) };
}, { publik: true });

CC.baca('auth.boot', '*', function (ctx) {
  var u = ctx.u, me = CC.profilSaya(u), set = CC.settingPublik(), prof = CC.profil(), w = CC.wib();
  var hikmah = CC.semua('Hikmah').filter(function (h) { return CC.ya(h.aktif || 'YA') && (!h.sasaran || h.sasaran === 'SEMUA' || (h.sasaran === 'SISWA') === (u.role === 'SW' || u.role === 'OT')); })
    .sort(function (a, b) { return CC.num(a.urutan) - CC.num(b.urutan); }).slice(0, 8)
    .map(function (h) { return { kategori: h.kategori, sumber: h.sumber, arab: h.teks_arab, terjemah: h.terjemah, hikmah: h.hikmah }; });
  var user = CC.satu('Users', u.imp ? u.imp.u : u.id);
  return {
    me: me, menu: CC.menuUntuk(u), badge: CC.badgeUntuk(u), setting: set,
    sekolah: { nama: set.NAMA_SEKOLAH, ta: set.TA_AKTIF, semester: set.SEMESTER, alamat: prof.alamat || '', logo: prof.logo_id || '', logo_v: prof.logo_id ? (prof.logo_v || prof.logo_id) : (prof.logo_v || ''), tagline: prof.tagline || '',
      kop_induk: prof.kop_induk || '', kop_cabang: prof.kop_cabang || '', kota_ttd: prof.kota_ttd || '', telepon: prof.telepon || '', email: prof.email || '', website: prof.website || '',
      npsn: prof.npsn || '', akreditasi: prof.akreditasi || '', kepala_sekolah: prof.kepala_sekolah || '', nip_kepala: prof.nip_kepala || '' },
    peranTersedia: u.imp ? [u.role] : (user ? CC.daftar(user.role) : u.roles),
    wajibGanti: user ? CC.ya(user.wajib_ganti) : false,
    hikmah: hikmah, pengumuman: CC.pengumumanUntuk(u).slice(0, 3),
    server: { tgl: w.tgl, jam: w.jamd, hari: w.hari, mode: (CC.env.info || {}).mode || 'server' }
  };
});

CC.tulis('auth.gantiPeran', '*', function (ctx, p) {
  var u = ctx.u; if (u.imp) throw CC.galat('FORBIDDEN', 'Tidak dapat berganti peran saat mode impersonate.');
  var user = CC.satu('Users', u.id); if (!user) throw CC.galat('NOT_FOUND', 'Akun tidak ditemukan.');
  if (CC.daftar(user.role).indexOf(p.role) < 0) throw CC.galat('FORBIDDEN', 'Peran tersebut tidak terdaftar pada akun Anda.');
  CC.audit(ctx, 'GANTI PERAN', u.role + ' → ' + p.role);
  return { token: CC.buatToken(user, p.role) };
});

CC.tulis('auth.gantiSandi', '*', function (ctx, p) {
  var u = ctx.u; if (u.imp || u.id === 'darurat') throw CC.galat('FORBIDDEN', 'Ganti sandi tidak tersedia untuk sesi ini.');
  var user = CC.satu('Users', u.id);
  if (!user || !CC.samaAman(CC.env.hash(p.lama || '', user.salt), user.hash_sandi)) throw CC.galat('VALIDATION', 'Sandi lama salah.', { lama: 'Sandi lama salah' });
  if (!CC.sandiKuat(p.baru)) throw CC.galat('VALIDATION', 'Sandi baru minimal 8 karakter, berisi huruf dan angka.', { baru: 'Minimal 8 karakter, huruf + angka' });
  if (p.baru === p.lama) throw CC.galat('VALIDATION', 'Sandi baru harus berbeda.', { baru: 'Harus berbeda dari sandi lama' });
  var patch = CC.aturSandi({ wajib_ganti: '' }, p.baru);
  CC.env.db.update('Users', u.id, patch);
  CC.env.cabutSesi(u.id);
  CC.audit(ctx, 'GANTI SANDI', u.id);
  return { token: CC.buatToken(Object.assign({}, user, patch), u.role) };
});

CC.tulis('auth.impersonate', 'SA', function (ctx, p) {
  var t = CC.satu('Users', p.userId); if (!t) throw CC.galat('NOT_FOUND', 'Akun tujuan tidak ditemukan.');
  if (CC.daftar(t.role).indexOf('SA') >= 0) throw CC.galat('FORBIDDEN', 'Tidak dapat mengakses sesama Super Admin.');
  var peran = p.role && CC.daftar(t.role).indexOf(p.role) >= 0 ? p.role : CC.daftar(t.role)[0];
  CC.audit(ctx, 'IMPERSONATE MULAI', t.username + ' (' + peran + ')');
  return { token: CC.buatToken(t, peran, { u: ctx.u.id, n: ctx.u.nama }) };
}, { tanpaImpersonate: true });

CC.tulis('auth.akhiriImpersonate', '*', function (ctx) {
  var u = ctx.u; if (!u.imp) throw CC.galat('VALIDATION', 'Anda tidak sedang dalam mode Akses Akun.');
  var admin = u.imp.u === 'darurat' ? { id: 'darurat', username: 'darurat', nama: 'Akses Darurat', role: 'SA' } : CC.satu('Users', u.imp.u);
  if (!admin) throw CC.galat('AUTH_REQUIRED', 'Akun admin tidak ditemukan. Silakan masuk ulang.');
  CC.audit(ctx, 'IMPERSONATE SELESAI', u.nama);
  return { token: CC.buatToken(admin, 'SA') };
});

/* ---------- Manajemen akun (Super Admin) ---------- */
CC.res('akun', {
  tabel: 'Users', baca: 'SA', tulis: 'SA', sembunyi: ['hash_sandi', 'salt'], urut: 'username', prefix: 'USR',
  kolom: ['id', 'username', 'role', 'sub_role', 'ref_id', 'nama', 'status'], wajib: ['username', 'role', 'nama'],
  isi: function (ctx, row, lama) {
    if (row.username) {
      row.username = row.username.toLowerCase().replace(/\s+/g, '');
      var lain = CC.cariUser(row.username); if (lain && (!lama || lain.id !== lama.id)) throw CC.galat('VALIDATION', 'Username sudah dipakai.', { username: 'Sudah dipakai' });
    }
    if (row.role !== undefined) {
      var rl = CC.daftar(String(row.role).toUpperCase()), bad = rl.filter(function (r) { return !CC.PERAN[r]; });
      if (!rl.length) throw CC.galat('VALIDATION', 'Pilih minimal satu peran.', { role: 'Wajib' });
      if (bad.length) throw CC.galat('VALIDATION', 'Peran tidak dikenal: ' + bad.join(', '), { role: 'Gunakan kode SA/KS/WK/KY/PP/GR/TU/SW/OT' });
      row.role = CC.urutPeran(rl).join(',');
    }
    if (row.sub_role !== undefined) row.sub_role = CC.urutSub(CC.daftar(row.sub_role).map(function (s) { return s.toUpperCase(); })).join(',');
    ctx._akunLama = lama ? { role: CC.daftar(lama.role).join(','), sub: CC.daftar(lama.sub_role).join(','), status: lama.status } : null;   // sebelum baris diperbarui
    if (!lama) { row.status = row.status || 'aktif'; row.dibuat = CC.wib().iso; row.wajib_ganti = 'YA'; ctx._sandiAwal = CC.sandiAcak(); CC.aturSandi(row, ctx._sandiAwal); }
  },
  perkaya: function (ctx, rows) {
    var peg = CC.mPegawai();
    return rows.map(function (r) {
      var pg = r.ref_id && peg[String(r.ref_id)], rl = CC.daftar(r.role);
      if (!pg || rl.indexOf('SA') >= 0 || rl.indexOf('SW') >= 0 || rl.indexOf('OT') >= 0) return r;
      r._jabatan = pg.jabatan || pg.kategori || '';
      var s = CC.peranDariPegawai(pg, r); if (s.berubah) { r._saran = s.role; r._saranSub = s.sub; }
      return r;
    });
  },
  setelah: function (ctx, row, lama, aksi) {
    if (aksi === 'tambah') row._sandiAwal = ctx._sandiAwal;
    if (lama && row && row.status && row.status !== 'aktif') CC.env.cabutSesi(lama.id);
    var sblm = ctx._akunLama;   /* peran/sub berubah → token lama (membawa peran lama) dicabut */
    if (lama && row && sblm && (CC.daftar(row.role).join(',') !== sblm.role || CC.daftar(row.sub_role).join(',') !== sblm.sub)) CC.env.cabutSesi(lama.id);
    if (row) { delete row.hash_sandi; delete row.salt; }
  },
  bolehHapus: function (ctx, r) { return r.id !== ctx.u.id; }
});

CC.tulis('akun.resetSandi', 'SA', function (ctx, p) {
  var t = CC.satu('Users', p.id); if (!t) throw CC.galat('NOT_FOUND', 'Akun tidak ditemukan.');
  var sandi = CC.sandiAcak();
  CC.env.db.update('Users', t.id, CC.aturSandi({ wajib_ganti: 'YA' }, sandi));
  CC.env.cabutSesi(t.id);
  CC.audit(ctx, 'RESET SANDI', t.username);
  return { username: t.username, sandi: sandi };
}, { tanpaImpersonate: true });

/* Buat akun massal untuk siswa / orang tua / pegawai yang belum punya akun */
CC.tulis('akun.buatMassal', 'SA', function (ctx, p) {
  var jenis = p.jenis, hasil = [], ada = {}, users = CC.semua('Users');
  users.forEach(function (x) { ada[String(x.username).toLowerCase()] = x; });
  var buat = function (username, nama, role, sub, ref) {
    if (ada[username]) return null;
    var sandi = CC.sandiAcak(), row = CC.aturSandi({ id: CC.id('USR'), username: username, role: role, sub_role: sub || '', ref_id: ref, nama: nama, status: 'aktif', wajib_ganti: 'YA', last_login: '', dibuat: CC.wib().iso }, sandi);
    CC.env.db.insert('Users', [row]); ada[username] = row; hasil.push({ username: username, sandi: sandi, nama: nama, peran: role }); return row;
  };
  var filterKelas = p.kelas || '', filterNis = p.NIS ? String(p.NIS) : '';
  if (jenis === 'siswa' || jenis === 'ortu') {
    CC.siswaAktif().filter(function (s) { return (!filterKelas || s.kelas === filterKelas) && (!filterNis || String(s.NIS) === filterNis); }).forEach(function (s) {
      if (jenis === 'siswa') buat(String(s.NIS).toLowerCase(), s.nama, 'SW', '', s.NIS);
      else {
        var un = 'ortu' + String(s.NIS).toLowerCase(), row = buat(un, s.nama_ortu || ('Wali ' + s.nama), 'OT', '', s.NIS) || ada[un];
        var link = CC.semua('OrangTua_Siswa').some(function (l) { return l.id_user_ortu === row.id && String(l.NIS) === String(s.NIS); });
        if (!link) CC.env.db.insert('OrangTua_Siswa', [{ id: CC.id('OTS'), id_user_ortu: row.id, NIS: s.NIS, hubungan: 'Orang Tua' }]);
      }
    });
  } else if (jenis === 'pegawai') {
    var sudah = {};   /* pegawai yang sudah punya akun (username apa pun, terhubung lewat ref_id) tidak dibuatkan akun ganda */
    users.forEach(function (x) { var rl = CC.daftar(x.role); if (x.ref_id && rl.indexOf('SW') < 0 && rl.indexOf('OT') < 0) sudah[String(x.ref_id)] = 1; });
    CC.semua('Pegawai').filter(function (g) { return (g.status || 'aktif') === 'aktif' && !sudah[String(g.NIP)]; }).forEach(function (g) {
      var pr = CC.peranDariPegawai(g);   /* peran mengikuti jabatan: Kepala Sekolah → KS, Wakasek → WK, Pengawas → PP, Yayasan → KY, guru → GR, tendik → TU */
      buat(String(g.NIP).toLowerCase().replace(/\s+/g, ''), g.nama, pr.role, pr.sub, g.NIP);
    });
  } else throw CC.galat('VALIDATION', 'Jenis harus siswa, ortu, atau pegawai.');
  CC.audit(ctx, 'BUAT AKUN MASSAL', jenis, null, { jumlah: hasil.length });
  return { dibuat: hasil.length, akun: hasil };
}, { tanpaImpersonate: true });

/* ---------- Sinkron peran akun pegawai dengan Data Guru & Tendik ----------
 * Peran pimpinan selalu mengikuti jabatan: Kepala Sekolah → KS · Wakasek/Wakil Kepala → WK (+ bidang di sub_role)
 * · Pengawas → PP · Ketua/Pengurus Yayasan → KY. Mengajar (penugasan, wali kelas, kategori Guru/BK) → GR + sub.
 * Tata Usaha/Tendik → TU. Peran GR/TU dan sub yang sudah ada tidak dicabut; akun Super Admin tidak diubah. */
CC.urutPeran = function (arr) { var o = []; arr.forEach(function (r) { if (r && o.indexOf(r) < 0) o.push(r); }); return o.sort(function (a, b) { return CC.URUT_PERAN.indexOf(a) - CC.URUT_PERAN.indexOf(b); }); };
CC.urutSub = function (arr) { var o = []; arr.forEach(function (r) { if (r && o.indexOf(r) < 0) o.push(r); }); return o.sort(function (a, b) { var x = CC.URUT_SUB.indexOf(a), y = CC.URUT_SUB.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); }); };
CC.pimpinanDariJabatan = function (jab) {
  var j = ' ' + String(jab || '').toLowerCase().replace(/[.,/()&:;+_-]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ', r = [], bidang = [];
  if (/ pengawas /.test(j)) r.push('PP');
  if (/ yayasan | bph | badan pembina | majelis dikdasmen /.test(j)) r.push('KY');
  if (/ (wakasek|waka|wakil kepala|wks) /.test(j)) {
    r.push('WK');
    if (/kurikulum/.test(j)) bidang.push('KURIKULUM');
    if (/kesiswaan/.test(j)) bidang.push('KESISWAAN');
    if (/sarana|sarpras/.test(j)) bidang.push('SARPRAS');
    if (/humas|hubungan masyarakat/.test(j)) bidang.push('HUMAS');
    if (/ismuba|keagamaan|al islam/.test(j)) bidang.push('ISMUBA');
  } else if (/ (kepala sekolah|kepsek) /.test(j)) r.push('KS');
  return { roles: r, bidang: bidang };
};
CC.peranDariPegawai = function (pg, akun) {
  pg = pg || {};
  var kat = String(pg.kategori || ''), jab = String(pg.jabatan || ''), nip = String(pg.NIP || pg.id || ''), ta = CC.cfg('TA_AKTIF');
  var lama = akun ? CC.daftar(String(akun.role || '').toUpperCase()) : [], subLama = akun ? CC.daftar(akun.sub_role).map(function (s) { return s.toUpperCase(); }) : [];
  var pim = CC.pimpinanDariJabatan(jab), roles = pim.roles.slice(), sub = [];
  var ajar = CC.semua('Penugasan_Mengajar').some(function (p) { return String(p.NIP) === nip && (!p.tahun_ajaran || p.tahun_ajaran === ta); });
  var wali = CC.semua('Kelas').some(function (k) { return String(k.wali_kelas) === nip; });
  var bk = kat === 'BK' || /(^|[^a-z])bk([^a-z]|$)|bimbingan|konselor|konseling/i.test(jab);
  var guruJab = /guru/i.test(jab), guru = kat === 'Guru' || bk || ajar || wali || guruJab;
  var tu = kat === 'TU' || kat === 'Tendik' || (!guru && !pim.roles.length && /tata usaha|(^|[^a-z])tu([^a-z]|$)|bendahara|operator|tendik|staf|pustakawan|laboran/i.test(jab));
  if (guru) {
    roles.push('GR');
    if (ajar || kat === 'Guru' || (guruJab && !bk)) sub.push('GURU');
    if (wali) sub.push('WALI');
    if (bk) sub.push('BK');
    if (/kesiswaan/i.test(jab)) sub.push('KESISWAAN');
    if (!sub.length) sub.push('GURU');
  }
  if (tu) roles.push('TU');
  var subTu = [];   // tugas TU mengikuti jabatan: Kepala TU / Bendahara (tanpa keduanya = Staf TU)
  if (tu) { var jt = ' ' + jab.toLowerCase().replace(/[.,/()&:;+_-]+/g, ' ').replace(/\s+/g, ' ') + ' '; if (/ (kepala (tata usaha|tu)|ka tu|kaur tu|kasubag tu|kasubbag tu|ktu) /.test(jt)) subTu.push('KTU'); if (/ bendahara /.test(jt)) subTu.push('BENDAHARA'); }
  pim.bidang.forEach(function (b) { if (sub.indexOf(b) < 0) sub.push(b); });
  var dikenali = roles.length > 0, catatan = '';
  if (kat === 'Pimpinan' && !pim.roles.length) { dikenali = false; catatan = 'Kategori Pimpinan, tetapi jabatan "' + (jab || '-') + '" tidak dikenali. Tulis jabatan seperti Kepala Sekolah, Wakasek Kesiswaan, Pengawas Sekolah, atau Ketua Yayasan.'; }
  if (!akun) {
    var baru = CC.urutPeran(roles); if (!baru.length) { baru = ['GR']; sub = ['GURU']; }
    sub = sub.concat(subTu);
    return { role: baru.join(','), sub: CC.urutSub(sub).join(','), dikenali: dikenali, catatan: catatan, berubah: true };
  }
  if (lama.indexOf('SA') >= 0 || lama.indexOf('SW') >= 0 || lama.indexOf('OT') >= 0) return { role: lama.join(','), sub: subLama.join(','), dikenali: dikenali, catatan: 'Akun Super Admin/siswa/orang tua tidak diubah.', berubah: false };
  var dasar = lama.filter(function (r) { return CC.PIMPINAN_ROLES.indexOf(r) < 0; });
  if (pim.roles.length) dasar = dasar.filter(function (r) { return r === 'GR' ? guru : r === 'TU' ? tu : true; });   // pimpinan bukan pengajar/tendik: GR/TU lama dilepas
  var akhir = CC.urutPeran(pim.roles.concat(dasar).concat(roles));
  if (kat === 'Pimpinan' && !pim.roles.length) akhir = CC.urutPeran(lama.concat(roles));   // jabatan tak dikenali: peran lama dipertahankan
  if (!akhir.length) akhir = lama.length ? lama : ['GR'];
  var subAkhir;
  if (pim.roles.indexOf('WK') >= 0) subAkhir = subLama.filter(function (s) { return CC.BIDANG_WK.indexOf(s) < 0 || pim.bidang.indexOf(s) >= 0 || (s === 'KESISWAAN' && sub.indexOf(s) >= 0); });
  else if (akhir.indexOf('WK') >= 0) subAkhir = subLama.slice();   // WK diatur manual: sub tidak disentuh
  else subAkhir = subLama.filter(function (s) { return CC.BIDANG_WK.indexOf(s) < 0 || s === 'KESISWAAN'; });
  sub.forEach(function (s) { if (subAkhir.indexOf(s) < 0) subAkhir.push(s); });
  if (akhir.indexOf('GR') < 0) subAkhir = subAkhir.filter(function (s) { return (CC.BIDANG_WK.indexOf(s) >= 0 && akhir.indexOf('WK') >= 0) || CC.SUB_TU.indexOf(s) >= 0; });
  if (tu) subAkhir = subAkhir.filter(function (s) { return CC.SUB_TU.indexOf(s) < 0; }).concat(subTu);   // jabatan TU berubah → tugas TU ikut
  if (akhir.indexOf('TU') < 0) subAkhir = subAkhir.filter(function (s) { return CC.SUB_TU.indexOf(s) < 0; });
  var r1 = akhir.join(','), s1 = CC.urutSub(subAkhir).join(',');
  var sama = r1 === lama.join(',') && s1 === CC.urutSub(subLama).join(',');
  return { role: r1, sub: s1, dikenali: dikenali, catatan: catatan, berubah: !sama };
};
CC.rencanaSinkronPeran = function () {
  var peg = CC.mPegawai(), ubah = [], cek = [], punya = {};
  CC.semua('Users').forEach(function (a) {
    var pg = a.ref_id && peg[String(a.ref_id)]; if (!pg) return; punya[String(a.ref_id)] = 1;
    var rl = CC.daftar(a.role); if (rl.indexOf('SA') >= 0 || rl.indexOf('SW') >= 0 || rl.indexOf('OT') >= 0) return;
    var s = CC.peranDariPegawai(pg, a), x = { id: a.id, username: a.username, nama: a.nama, jabatan: pg.jabatan || '', kategori: pg.kategori || '', role_lama: a.role || '', sub_lama: a.sub_role || '', role: s.role, sub: s.sub, catatan: s.catatan };
    if (s.berubah) ubah.push(x); else if (s.catatan && !s.dikenali) cek.push(x);
  });
  var tanpaAkun = CC.semua('Pegawai').filter(function (g) { return (g.status || 'aktif') === 'aktif' && !punya[String(g.NIP)]; }).length;
  return { ubah: ubah, cek: cek, tanpaAkun: tanpaAkun };
};
CC.terapkanPeran = function (ctx, x) {
  CC.env.db.update('Users', x.id, { role: x.role, sub_role: x.sub });
  CC.env.cabutSesi(x.id);   // token lama membawa peran lama: wajib masuk ulang
  CC.audit(ctx, 'SINKRON PERAN', x.username, { role: x.role_lama, sub_role: x.sub_lama }, { role: x.role, sub_role: x.sub });
};
CC.tulis('akun.sinkronPeran', 'SA', function (ctx, p) {
  var r = CC.rencanaSinkronPeran();
  if (!p.terapkan) return r;
  var pilih = p.ids ? [].concat(p.ids).map(String) : null, jadi = r.ubah.filter(function (x) { return !pilih || pilih.indexOf(String(x.id)) >= 0; });
  jadi.forEach(function (x) { CC.terapkanPeran(ctx, x); });
  return { diubah: jadi.length, akun: jadi, cek: r.cek, tanpaAkun: r.tanpaAkun };
}, { tanpaImpersonate: true });

CC.baca('akun.daftarImpersonate', 'SA', function () {
  return CC.semua('Users').filter(function (x) { return CC.daftar(x.role).indexOf('SA') < 0 && (x.status || 'aktif') === 'aktif'; })
    .map(function (x) { return { id: x.id, username: x.username, nama: x.nama, role: x.role }; })
    .sort(function (a, b) { return a.nama < b.nama ? -1 : 1; });
});

CC.baca('audit.list', 'SA', function (ctx, p) {
  var rows = CC.env.db.ekor('Audit_Log', Math.min(CC.num(p.batas) || 300, 1000)).reverse(), q = CC.str(p.q).toLowerCase();
  if (q) rows = rows.filter(function (r) { return (r.user + ' ' + r.aksi + ' ' + r.objek).toLowerCase().indexOf(q) >= 0; });
  return rows;
});
CC.baca('login.list', 'SA', function (ctx, p) { return CC.env.db.ekor('Sesi_Login', Math.min(CC.num(p.batas) || 200, 1000)).reverse(); });
