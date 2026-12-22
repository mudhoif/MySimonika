/* =====================================================================
 * SIMONIKA — KEDISIPLINAN & SP, AL-QUR'ANKU, BK & KONSELING, ANTI-BULLYING
 * PRD §5.7 (FR-DIS-01..05), §5.8 (FR-BUL-01..04)
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};
CC.R_DIS_LIHAT = 'SA KS WK KY GR TU SW OT';

/* Pengelola jenis & poin pelanggaran: Super Admin, guru BK, dan Wakasek/Guru Kesiswaan (sub_role BK / KESISWAAN pada peran GR atau WK) */
CC.kelolaDisiplin = function (u) {
  if (!u) return false; if (u.role === 'SA') return true;
  var r = CC.daftar(u.roles || u.role), sub = u.sub || [];
  return (r.indexOf('GR') >= 0 || r.indexOf('WK') >= 0) && (sub.indexOf('BK') >= 0 || sub.indexOf('KESISWAAN') >= 0);
};
/* Jenis bawaan untuk poin otomatis keterlambatan (id tetap, tidak dapat dihapus; nonaktifkan untuk mematikan) */
CC.JENIS_TELAT = { id: 'JP-TLT3', nama: 'Terlambat datang 3 kali dalam sepekan (otomatis)', kategori: 'Ringan', poin: 5, aktif: 'YA' };
CC.KATEGORI_PELANGGARAN = ['Ringan', 'Sedang', 'Berat'];
CC.res('jenis-pelanggaran', { tabel: 'Jenis_Pelanggaran', baca: 'SA KS WK KY GR TU', tulis: 'SA WK GR', prefix: 'JPL', urut: 'kategori',
  kolom: ['id', 'nama', 'kategori', 'poin', 'aktif'], wajib: ['nama', 'kategori', 'poin'], pkManual: true,
  lingkup: function (ctx, rows) { return rows.some(function (r) { return r.id === CC.JENIS_TELAT.id; }) ? rows : rows.concat([Object.assign({ _belumAda: true }, CC.JENIS_TELAT)]); },
  bolehUbah: function (ctx) { return CC.kelolaDisiplin(ctx.u); },
  bolehHapus: function (ctx, r) {
    if (!CC.kelolaDisiplin(ctx.u)) return false;
    if (r.id === CC.JENIS_TELAT.id) throw CC.galat('VALIDATION', 'Jenis ini dipakai sistem untuk poin otomatis keterlambatan. Ubah poinnya, atau ubah status menjadi Nonaktif untuk mematikan poin otomatis.');
    var n = CC.semua('Pelanggaran').filter(function (p) { return p.id_jenis === r.id; }).length;
    if (n) throw CC.galat('VALIDATION', 'Jenis "' + r.nama + '" sudah dipakai pada ' + n + ' catatan pelanggaran sehingga tidak dapat dihapus. Ubah status menjadi Nonaktif agar tidak dipakai lagi.');
    return true;
  },
  isi: function (ctx, row, lama) {
    if (!CC.kelolaDisiplin(ctx.u)) throw CC.galat('FORBIDDEN', 'Jenis & poin pelanggaran dikelola Super Admin, BK, dan Wakasek Kesiswaan.');
    if (!lama && row.id && row.id !== CC.JENIS_TELAT.id) throw CC.galat('NOT_FOUND', 'Data tidak ditemukan (mungkin sudah dihapus).');
    if (row.nama !== undefined) {
      row.nama = CC.str(row.nama).replace(/\s+/g, ' ');
      var nm = row.nama.toLowerCase(), id = (lama && lama.id) || row.id;
      if (CC.semua('Jenis_Pelanggaran').some(function (j) { return j.id !== id && String(j.nama).trim().toLowerCase() === nm; })) throw CC.galat('VALIDATION', 'Nama pelanggaran sudah ada.', { nama: 'Sudah ada' });
    }
    if (row.kategori !== undefined && CC.KATEGORI_PELANGGARAN.indexOf(row.kategori) < 0) throw CC.galat('VALIDATION', 'Kategori: Ringan, Sedang, atau Berat.', { kategori: 'Pilih dari daftar' });
    if (row.poin !== undefined) { var p = CC.num(row.poin); if (p <= 0 || p > 100 || Math.round(p) !== p) throw CC.galat('VALIDATION', 'Poin berupa bilangan bulat 1–100.', { poin: '1–100' }); row.poin = p; }
    if (row.aktif !== undefined || !lama) row.aktif = row.aktif === 'TIDAK' || row.aktif === false ? 'TIDAK' : 'YA';
  },
  perkaya: function (ctx, rows) {
    var pakai = {}; CC.semua('Pelanggaran').forEach(function (p) { pakai[p.id_jenis] = (pakai[p.id_jenis] || 0) + 1; });
    var kelola = CC.kelolaDisiplin(ctx.u);
    return rows.map(function (r) { r._dipakai = pakai[r.id] || 0; r._otomatis = r.id === CC.JENIS_TELAT.id; r._ubah = kelola; r._hapus = kelola && !r._otomatis && !r._dipakai; return r; });
  } });

/* ---------- Poin otomatis: terlambat datang ≥ TELAT_PEKAN_BATAS kali dalam sepekan (Senin–Minggu) ---------- */
CC.seninDari = function (tgl) { var d = new Date(String(tgl).slice(0, 10) + 'T00:00:00Z').getUTCDay(); return CC.tambahHari(String(tgl).slice(0, 10), -((d + 6) % 7)); };
CC.batasTelat = function () { return Math.max(1, CC.cfgNum('TELAT_PEKAN_BATAS') || 3); };
/* peta NIS → [tanggal terlambat] untuk satu pekan; disimpan di kv agar scan gerbang tidak membaca ulang tabel log */
CC.telatPekan = function (senin, segar) {
  var k = 'telat_' + senin, m = segar ? null : CC.env.kv.get(k);
  if (!m) {
    m = {}; var minggu = CC.tambahHari(senin, 6), n = Math.max(6000, CC.siswaAktif().length * 9);
    CC.env.db.ekor('Presensi_Siswa_Harian', n).forEach(function (r) {
      var t = String(r.tanggal).slice(0, 10); if (r.status !== 'Terlambat' || t < senin || t > minggu) return;
      var a = m[r.NIS] = m[r.NIS] || []; if (a.indexOf(t) < 0) a.push(t);
    });
    CC.env.kv.put(k, m, 21600);
  }
  return m;
};
CC.jenisTelat = function (buat) {
  var j = CC.satu('Jenis_Pelanggaran', CC.JENIS_TELAT.id);
  if (!j && buat) { CC.env.db.insert('Jenis_Pelanggaran', [Object.assign({}, CC.JENIS_TELAT)]); j = CC.satu('Jenis_Pelanggaran', CC.JENIS_TELAT.id) || CC.JENIS_TELAT; }
  return j || CC.JENIS_TELAT;
};
CC.idPoinTelat = function (nis, senin) { return 'TLT-' + nis + '-' + senin; };
/* beri poin sekali per siswa per pekan (id tetap → aman diulang) */
CC.beriPoinTelat = function (nis, senin, tanggal) {
  var batas = CC.batasTelat(); tanggal = (tanggal || []).slice().sort();
  if (tanggal.length < batas) return null;
  var id = CC.idPoinTelat(nis, senin); if (CC.satu('Pelanggaran', id)) return null;
  var j = CC.jenisTelat(true); if (j.aktif === 'TIDAK' || CC.num(j.poin) <= 0) return null;
  var s = CC.mSiswa()[nis]; if (!s || (s.status || 'aktif') !== 'aktif') return null;
  var lbl = function (t) { return CC.tglLabel(t).replace(/^\w+, /, ''); };
  CC.env.db.insert('Pelanggaran', [{ id: id, tanggal: tanggal[batas - 1], NIS: nis, id_jenis: j.id, poin: CC.num(j.poin), pencatat: 'Sistem (otomatis)', bukti_id: '',
    catatan: 'Terlambat datang ' + tanggal.length + '× pada pekan ' + lbl(senin) + ' – ' + lbl(CC.tambahHari(senin, 6)) + ': ' + tanggal.map(lbl).join(', ') + '.' }]);
  var total = CC.perbaruiPoin(nis);
  CC.notif('POIN_TELAT', { nama: s.nama_ortu || ('Wali ' + s.nama), hp: s.no_wa_ortu, email: s.email_ortu }, { siswa: s.nama, kelas: CC.nKelas(s.kelas), kali: tanggal.length, poin: CC.num(j.poin), total: total }, id);
  return { id: id, NIS: nis, nama: s.nama, poin: CC.num(j.poin), total: total };
};
/* sapu satu pekan (pemicu harian & tombol "Periksa sekarang"): baca ulang data, beri poin yang belum ada */
CC.sapuTelat = function (senin) {
  var m = CC.telatPekan(senin, true), hasil = [];
  Object.keys(m).forEach(function (nis) { var h = CC.beriPoinTelat(nis, senin, m[nis]); if (h) hasil.push(h); });
  return hasil;
};
CC.baca('disiplin.telat', 'SA KS WK KY GR TU', function (ctx, p) {
  var w = CC.wib(), senin = /^\d{4}-\d{2}-\d{2}$/.test(p.senin || '') ? CC.seninDari(p.senin) : CC.seninDari(w.tgl), m = CC.telatPekan(senin);
  var batas = CC.batasTelat(), j = CC.jenisTelat(false), ms = CC.mSiswa(), lingkup = CC.lingkupNIS(ctx.u);
  var rows = Object.keys(m).filter(function (nis) { return ms[nis] && (!lingkup || lingkup.indexOf(String(nis)) >= 0); }).map(function (nis) {
    var s = ms[nis], t = m[nis].slice().sort(), plg = CC.satu('Pelanggaran', CC.idPoinTelat(nis, senin));
    return { NIS: nis, nama: s.nama, kelas: CC.nKelas(s.kelas), id_kelas: s.kelas, foto: s.foto_id, jumlah: t.length, tanggal: t, diberi: !!plg, poin_diberi: plg ? CC.num(plg.poin) : 0, batal: !!(plg && /^DIBATALKAN/.test(plg.catatan || '')) };
  }).sort(function (a, b) { return b.jumlah - a.jumlah || (a.nama < b.nama ? -1 : 1); });
  return { senin: senin, minggu: CC.tambahHari(senin, 6), ini: senin === CC.seninDari(w.tgl), batas: batas, poin: CC.num(j.poin), aktif: j.aktif !== 'TIDAK', nama_jenis: j.nama, kelola: CC.kelolaDisiplin(ctx.u),
    stat: { siswa: rows.length, kena: rows.filter(function (r) { return r.diberi && !r.batal; }).length, hampir: rows.filter(function (r) { return !r.diberi && r.jumlah === batas - 1; }).length, kejadian: rows.reduce(function (a, r) { return a + r.jumlah; }, 0) },
    rows: rows };
});
CC.tulis('disiplin.cekTelat', 'SA WK GR', function (ctx, p) {
  if (!CC.kelolaDisiplin(ctx.u)) throw CC.galat('FORBIDDEN', 'Hanya Super Admin, BK, dan Wakasek Kesiswaan.');
  var senin = /^\d{4}-\d{2}-\d{2}$/.test(p.senin || '') ? CC.seninDari(p.senin) : CC.seninDari(CC.wib().tgl), h = CC.sapuTelat(senin);
  if (h.length) CC.audit(ctx, 'POIN TELAT OTOMATIS', senin, null, { siswa: h.map(function (x) { return x.NIS; }).join(',') });
  return { hasil: h, pesan: h.length ? 'Poin keterlambatan diberikan kepada ' + h.length + ' siswa.' : 'Tidak ada siswa baru yang mencapai batas keterlambatan pekan ini.' };
});

CC.hitungPoin = function (nis) { return CC.semua('Pelanggaran').filter(function (p) { return String(p.NIS) === String(nis); }).reduce(function (a, p) { return a + CC.num(p.poin); }, 0); };
CC.levelSP = function (poin) { return poin >= CC.cfgNum('POIN_SP3') ? 3 : poin >= CC.cfgNum('POIN_SP2') ? 2 : poin >= CC.cfgNum('POIN_SP1') ? 1 : 0; };
CC.perbaruiPoin = function (nis) {
  var total = CC.hitungPoin(nis), w = CC.wib(), r = CC.satu('Poin_Rekap', nis);
  if (r) CC.env.db.update('Poin_Rekap', nis, { total_poin: total, update_terakhir: w.iso });
  else { CC.env.db.insert('Poin_Rekap', [{ NIS: nis, total_poin: total, level_sp_terakhir: '', update_terakhir: w.iso }]); r = { level_sp_terakhir: '' }; }
  /* FR-DIS-02: siapkan usulan SP bila melewati ambang & belum ada SP pada tingkat itu */
  var lvl = CC.levelSP(total), sudah = CC.num(r.level_sp_terakhir);
  if (lvl > sudah) {
    var ada = CC.semua('SP').some(function (s) { return String(s.NIS) === String(nis) && CC.num(s.tingkat) === lvl && s.status !== 'Dikembalikan'; });
    if (!ada) CC.env.db.insert('SP', [{ id: CC.id('SPX'), nomor: '', NIS: nis, tingkat: lvl, tanggal: w.tgl, total_poin: total, alasan: 'Akumulasi poin pelanggaran mencapai ' + total + ' poin.', status: 'Usulan', pengusul: 'Sistem', penyetuju: '', tgl_setuju: '', catatan: '', file_pdf_id: '', kode_verifikasi: '' }]);
  }
  return total;
};
CC.tulis('disiplin.catat', 'SA WK GR', function (ctx, p) {
  if (ctx.u.role === 'WK' && !CC.isSub(ctx.u, 'KESISWAAN')) throw CC.galat('FORBIDDEN', 'Pencatatan pelanggaran oleh guru, BK, dan Wakasek Kesiswaan.');
  var nisList = [].concat(p.NIS || []).map(String).filter(Boolean); if (!nisList.length) throw CC.galat('VALIDATION', 'Pilih siswa.', { NIS: 'Wajib' });
  var j = CC.satu('Jenis_Pelanggaran', p.id_jenis); if (!j) throw CC.galat('VALIDATION', 'Pilih jenis pelanggaran.', { id_jenis: 'Wajib' });
  if (j.id === CC.JENIS_TELAT.id) throw CC.galat('VALIDATION', 'Poin keterlambatan sepekan diberikan otomatis oleh sistem. Pilih "Terlambat masuk sekolah" untuk satu kali terlambat.', { id_jenis: 'Otomatis' });
  if (j.aktif === 'TIDAK') throw CC.galat('VALIDATION', 'Jenis pelanggaran ini sudah dinonaktifkan.', { id_jenis: 'Nonaktif' });
  var bukti = p._berkas ? CC.simpanBerkas(p._berkas, 'BUKTI_KESISWAAN/Pelanggaran', ctx) : '', w = CC.wib(), hasil = [];
  nisList.slice(0, 40).forEach(function (nis) {
    var s = CC.mSiswa()[nis]; if (!s) throw CC.galat('NOT_FOUND', 'Siswa ' + nis + ' tidak ditemukan.');
    CC.env.db.insert('Pelanggaran', [{ id: CC.id('PLG'), tanggal: p.tanggal || w.tgl, NIS: nis, id_jenis: j.id, poin: CC.num(j.poin), pencatat: ctx.u.nama, bukti_id: bukti, catatan: CC.str(p.catatan) }]);
    hasil.push({ NIS: nis, nama: s.nama, total: CC.perbaruiPoin(nis) });
  });
  CC.audit(ctx, 'CATAT PELANGGARAN', j.nama, null, { siswa: nisList.join(','), poin: j.poin });
  return { hasil: hasil, pesan: 'Pelanggaran "' + j.nama + '" (+' + j.poin + ' poin) tercatat untuk ' + hasil.length + ' siswa.' };
});
CC.tulis('disiplin.hapus', 'SA WK GR', function (ctx, p) {
  if (!CC.kelolaDisiplin(ctx.u)) throw CC.galat('FORBIDDEN', 'Hanya Super Admin, BK, dan Wakasek Kesiswaan.');
  var r = CC.satu('Pelanggaran', p.id); if (!r) throw CC.galat('NOT_FOUND', 'Data tidak ditemukan.'); CC.wajib(p, ['alasan']);
  if (/^TLT-/.test(r.id)) {
    if (/^DIBATALKAN/.test(r.catatan || '')) throw CC.galat('VALIDATION', 'Poin otomatis ini sudah dibatalkan.');
    CC.env.db.update('Pelanggaran', r.id, { poin: 0, catatan: 'DIBATALKAN (' + CC.str(p.alasan) + ', oleh ' + ctx.u.nama + ') — ' + (r.catatan || '') });
    CC.perbaruiPoin(r.NIS); CC.audit(ctx, 'BATALKAN POIN TELAT', r.id, r, { alasan: p.alasan }); return { ok: true, batal: true };
  }
  CC.env.db.hapus('Pelanggaran', r.id); CC.perbaruiPoin(r.NIS); CC.audit(ctx, 'HAPUS PELANGGARAN', r.id, r, { alasan: p.alasan }); return { ok: true };
});
CC.baca('disiplin.list', CC.R_DIS_LIHAT, function (ctx, p) {
  var u = ctx.u, w = CC.wib(), batas = CC.cfgNum('BATAS_POIN') || 25, poin = CC.peta('Poin_Rekap', 'NIS'), sp = CC.semua('SP');
  var siswa = CC.saringNIS(u, CC.siswaAktif()); if (p.kelas) siswa = siswa.filter(function (s) { return s.kelas === p.kelas; });
  var bulanIni = CC.semua('Pelanggaran').filter(function (x) { return String(x.tanggal).slice(0, 7) === w.bulan; });
  var lingkup = CC.lingkupNIS(u);
  if (lingkup) bulanIni = bulanIni.filter(function (x) { return lingkup.indexOf(String(x.NIS)) >= 0; });
  var spL = lingkup ? sp.filter(function (s) { return lingkup.indexOf(String(s.NIS)) >= 0; }) : sp;
  var rows = siswa.map(function (s) {
    var pr = poin[s.NIS] || {}, tot = CC.num(pr.total_poin), spS = spL.filter(function (x) { return x.NIS === s.NIS; }).sort(function (a, b) { return CC.num(b.tingkat) - CC.num(a.tingkat); });
    var aktif = spS.filter(function (x) { return x.status !== 'Dikembalikan'; })[0];
    return { NIS: s.NIS, nama: s.nama, kelas: CC.nKelas(s.kelas), id_kelas: s.kelas, foto: s.foto_id, poin: tot, persen: Math.min(100, Math.round(tot / batas * 100)),
      sp: aktif ? 'SP ' + aktif.tingkat : '', sp_status: aktif ? aktif.status : '', sp_id: aktif ? aktif.id : '' };
  });
  if (p.status === 'sp') rows = rows.filter(function (r) { return r.sp; }); else if (p.status === 'aman') rows = rows.filter(function (r) { return !r.sp && r.persen < 80; }); else if (p.status === 'dekat') rows = rows.filter(function (r) { return r.persen >= 60 && !r.sp; });
  rows.sort(function (a, b) { return b.poin - a.poin || (a.nama < b.nama ? -1 : 1); });
  return {
    stat: { bulanIni: bulanIni.length, mendekati: rows.filter(function (r) { return r.persen >= 60 && r.persen < 100; }).length + rows.filter(function (r) { return r.persen >= 100 && !r.sp; }).length,
      menunggu: spL.filter(function (s) { return s.status === 'Diajukan'; }).length, usulan: spL.filter(function (s) { return s.status === 'Usulan'; }).length,
      terbit: spL.filter(function (s) { return s.status === 'Terbit' && String(s.tgl_setuju).slice(0, 4) === w.tgl.slice(0, 4); }).length },
    rows: p.semua ? rows : rows.filter(function (r) { return r.poin > 0 || r.sp; }), batas: batas, totalSiswa: siswa.length
  };
});
CC.baca('disiplin.detail', CC.R_DIS_LIHAT, function (ctx, p) {
  if (!CC.bolehNIS(ctx.u, p.NIS)) throw CC.galat('FORBIDDEN', 'Data siswa di luar cakupan akun Anda.');
  var s = CC.mSiswa()[p.NIS], jp = CC.peta('Jenis_Pelanggaran');
  if (!s) throw CC.galat('NOT_FOUND', 'Siswa dengan NIS ' + (p.NIS || '-') + ' tidak ditemukan.');
  var riwayat = CC.semua('Pelanggaran').filter(function (x) { return String(x.NIS) === String(p.NIS); }).sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : -1; })
    .map(function (x) { return { id: x.id, tanggal: x.tanggal, nama: (jp[x.id_jenis] || {}).nama || x.id_jenis, kategori: (jp[x.id_jenis] || {}).kategori || '', poin: CC.num(x.poin), pencatat: x.pencatat, catatan: x.catatan, bukti_id: x.bukti_id }; });
  var sp = CC.semua('SP').filter(function (x) { return String(x.NIS) === String(p.NIS); }).sort(function (a, b) { return CC.num(b.tingkat) - CC.num(a.tingkat); });
  return { siswa: { NIS: s.NIS, nama: s.nama, kelas: CC.nKelas(s.kelas), foto: s.foto_id, ortu: s.nama_ortu }, poin: CC.hitungPoin(p.NIS), batas: CC.cfgNum('BATAS_POIN'), riwayat: riwayat, sp: sp };
});

/* ---------- SP 1–3 (FR-DIS-03) ---------- */
CC.bolehKesiswaan = function (u) { return u.role === 'SA' || CC.isSub(u, 'KESISWAAN') || CC.isSub(u, 'BK'); };
CC.tulis('sp.ajukan', 'SA WK GR', function (ctx, p) {
  if (!CC.bolehKesiswaan(ctx.u)) throw CC.galat('FORBIDDEN', 'Pengajuan SP oleh Kesiswaan/BK.');
  var s = CC.mSiswa()[p.NIS]; if (!s) throw CC.galat('NOT_FOUND', 'Siswa tidak ditemukan.');
  var tot = CC.hitungPoin(s.NIS), tingkat = CC.num(p.tingkat) || Math.max(1, CC.levelSP(tot)), w = CC.wib();
  if (tingkat < 1 || tingkat > 3) throw CC.galat('VALIDATION', 'Tingkat SP 1–3.');
  var ada = CC.semua('SP').filter(function (x) { return x.NIS === s.NIS && CC.num(x.tingkat) === tingkat && ['Usulan', 'Diajukan', 'Dikembalikan'].indexOf(x.status) >= 0; })[0];
  var data = { status: 'Diajukan', pengusul: ctx.u.nama, alasan: CC.str(p.alasan) || (ada ? ada.alasan : 'Akumulasi poin ' + tot), total_poin: tot, tanggal: w.tgl };
  if (ada) CC.env.db.update('SP', ada.id, data);
  else CC.env.db.insert('SP', [Object.assign({ id: CC.id('SPX'), nomor: '', NIS: s.NIS, tingkat: tingkat, penyetuju: '', tgl_setuju: '', catatan: '', file_pdf_id: '', kode_verifikasi: '' }, data)]);
  CC.audit(ctx, 'AJUKAN SP', s.NIS + ' SP' + tingkat); return { pesan: 'SP ' + tingkat + ' untuk ' + s.nama + ' diajukan ke Kepala Sekolah.' };
});
CC.tulis('sp.putuskan', 'SA KS', function (ctx, p) {
  var sp = CC.satu('SP', p.id); if (!sp) throw CC.galat('NOT_FOUND', 'SP tidak ditemukan.');
  if (sp.status !== 'Diajukan') throw CC.galat('VALIDATION', 'SP berstatus ' + sp.status + '.');
  var w = CC.wib(), s = CC.mSiswa()[sp.NIS] || {};
  if (p.keputusan === 'Dikembalikan') { CC.wajib(p, ['catatan']); CC.env.db.update('SP', sp.id, { status: 'Dikembalikan', catatan: CC.str(p.catatan) }); CC.audit(ctx, 'KEMBALIKAN SP', sp.id); return { status: 'Dikembalikan' }; }
  if (p.keputusan !== 'Terbit') throw CC.galat('VALIDATION', 'Keputusan tidak dikenal.');
  var urut = CC.env.seq('SP_' + w.tgl.slice(0, 4)), nomor = ('00' + urut).slice(-3) + '/SP-' + sp.tingkat + '/SMA-MP/' + w.tgl.slice(0, 4);
  var patch = { status: 'Terbit', nomor: nomor, penyetuju: ctx.u.nama, tgl_setuju: w.tgl, kode_verifikasi: CC.env.hmac('SP|' + sp.id + '|' + nomor, 'QR').slice(0, 12), catatan: CC.str(p.catatan) };
  CC.env.db.update('SP', sp.id, patch);
  var rk = CC.satu('Poin_Rekap', sp.NIS); if (rk) CC.env.db.update('Poin_Rekap', sp.NIS, { level_sp_terakhir: sp.tingkat });
  CC.audit(ctx, 'TERBITKAN SP', nomor, { status: sp.status }, patch);
  CC.notif('SP_TERBIT', { nama: s.nama_ortu || ('Wali ' + s.nama), hp: s.no_wa_ortu, email: s.email_ortu }, { siswa: s.nama, kelas: CC.nKelas(s.kelas), tingkat: sp.tingkat, nomor: nomor, poin: sp.total_poin, link: CC.cfg('APP_URL') ? CC.cfg('APP_URL') + '#/verifikasi?sp=' + sp.id + '.' + patch.kode_verifikasi : '' }, sp.id);
  return Object.assign({}, sp, patch);
});
CC.baca('sp.cetak', 'SA KS WK GR TU SW OT', function (ctx, p) {
  var sp = CC.satu('SP', p.id); if (!sp || !CC.bolehNIS(ctx.u, sp.NIS)) throw CC.galat('NOT_FOUND', 'SP tidak ditemukan.');
  if (sp.status !== 'Terbit' && ['SA', 'KS'].indexOf(ctx.u.role) < 0 && !CC.bolehKesiswaan(ctx.u)) throw CC.galat('FORBIDDEN', 'SP belum terbit.');
  var s = CC.mSiswa()[sp.NIS] || {}, d = CC.semua('Pelanggaran').filter(function (x) { return x.NIS === sp.NIS; }), jp = CC.peta('Jenis_Pelanggaran');
  return { sp: sp, siswa: { NIS: s.NIS, nama: s.nama, kelas: CC.nKelas(s.kelas), ortu: s.nama_ortu, alamat: s.alamat }, profil: CC.A['profil.get'].fn(ctx, {}), wali: CC.nPegawai((CC.mKelas()[s.kelas] || {}).wali_kelas), wali_nip: (CC.mPegawai()[(CC.mKelas()[s.kelas] || {}).wali_kelas] || {}).NIP || '',
    pelanggaran: d.map(function (x) { return { tanggal: x.tanggal, nama: (jp[x.id_jenis] || {}).nama, poin: x.poin }; }), verifikasi: sp.kode_verifikasi ? sp.id + '.' + sp.kode_verifikasi : '' };
});
CC.baca('sp.verifikasi', null, function (ctx, p) {
  var m = String(p.kode || '').match(/^([\w-]+)\.([\w-]{12})$/); if (!m) return { valid: false };
  var sp = CC.satu('SP', m[1]); if (!sp || sp.status !== 'Terbit' || !CC.samaAman(sp.kode_verifikasi, m[2])) return { valid: false };
  var s = CC.mSiswa()[sp.NIS] || {};
  return { valid: true, nomor: sp.nomor, tingkat: sp.tingkat, tanggal: CC.tglLabel(sp.tgl_setuju), siswa: CC.samarNama(s.nama), sekolah: CC.cfg('NAMA_SEKOLAH'), penyetuju: sp.penyetuju };
}, { publik: true });

/* ---------- Al-Qur'anku (FR-DIS-04) ---------- */
CC.tulis('quran.catat', 'SA GR SW', function (ctx, p) {
  var u = ctx.u, nis = u.role === 'SW' ? u.ref : String(p.NIS || '');
  if (!nis || !CC.mSiswa()[nis]) throw CC.galat('VALIDATION', 'Pilih siswa.', { NIS: 'Wajib' });
  if (u.role === 'GR' && !CC.bolehNIS(u, nis)) throw CC.galat('FORBIDDEN', 'Siswa di luar kelas Anda.');
  if (['Tilawah', 'Hafalan', 'Ibadah'].indexOf(p.kegiatan) < 0) throw CC.galat('VALIDATION', 'Pilih kegiatan.', { kegiatan: 'Tilawah/Hafalan/Ibadah' });
  CC.wajib(p, ['surah_ayat', 'jumlah']);
  var guru = u.role !== 'SW', row = { id: CC.id('QRN'), tanggal: p.tanggal || CC.wib().tgl, NIS: nis, kegiatan: p.kegiatan, surah_ayat: CC.str(p.surah_ayat), jumlah: CC.num(p.jumlah),
    satuan: p.satuan || (p.kegiatan === 'Tilawah' ? 'Halaman' : p.kegiatan === 'Hafalan' ? 'Ayat' : 'Kali'), paraf_guru: guru ? u.nama : '', status: guru ? 'Diparaf' : 'Menunggu', catatan: CC.str(p.catatan) };
  CC.env.db.insert('AlquranKU', [row]); return row;
});
CC.tulis('quran.paraf', 'SA GR', function (ctx, p) {
  var n = 0; [].concat(p.ids || p.id || []).slice(0, 100).forEach(function (id) { var r = CC.satu('AlquranKU', id); if (r && r.status === 'Menunggu' && CC.bolehNIS(ctx.u, r.NIS)) { CC.env.db.update('AlquranKU', id, { status: 'Diparaf', paraf_guru: ctx.u.nama, catatan: p.catatan ? CC.str(p.catatan) : r.catatan }); n++; } });
  return { jumlah: n, pesan: n + ' setoran diparaf.' };
});
CC.baca('quran.list', 'SA KS WK GR SW OT', function (ctx, p) {
  var w = CC.wib(), rows = CC.saringNIS(ctx.u, CC.semua('AlquranKU')), ms = CC.mSiswa();
  if (p.kelas) rows = rows.filter(function (r) { return (ms[r.NIS] || {}).kelas === p.kelas; });
  if (p.kegiatan) rows = rows.filter(function (r) { return r.kegiatan === p.kegiatan; });
  var bulan = rows.filter(function (r) { return String(r.tanggal).slice(0, 7) === w.bulan; });
  var minggu = CC.tambahHari(w.tgl, -6);
  var siswaL = CC.lingkupNIS(ctx.u) || CC.siswaAktif().map(function (s) { return s.NIS; });
  var ibadahAktif = {}; rows.forEach(function (r) { if (r.kegiatan === 'Ibadah' && r.tanggal >= CC.tambahHari(w.tgl, -13)) ibadahAktif[r.NIS] = 1; });
  var hafalan = rows.filter(function (r) { return r.kegiatan === 'Hafalan' && r.status === 'Diparaf'; }).reduce(function (a, r) { return a + CC.num(r.jumlah); }, 0);
  return {
    stat: { hafalanAyat: hafalan, targetAyat: 564 * Math.max(1, siswaL.length), /* target Juz 30 = 564 ayat per siswa */
      tilawahBulan: Math.round(bulan.filter(function (r) { return r.kegiatan === 'Tilawah'; }).reduce(function (a, r) { return a + CC.halQuran(r); }, 0) * 10) / 10,
      tilawahMinggu: Math.round(rows.filter(function (r) { return r.kegiatan === 'Tilawah' && r.tanggal >= minggu; }).reduce(function (a, r) { return a + CC.halQuran(r); }, 0) * 10) / 10,
      menunggu: rows.filter(function (r) { return r.status === 'Menunggu'; }).length,
      konsisten: siswaL.length ? Math.round(Object.keys(ibadahAktif).length / siswaL.length * 100) : 0, hariIni: rows.some(function (r) { return r.tanggal === w.tgl; }) },
    rows: CC.urutkan(rows, '-tanggal').slice(0, p.batas || 500).map(function (r) { var s = ms[r.NIS] || {}; return Object.assign({}, r, { _nama: s.nama || r.NIS, _kelas: CC.nKelas(s.kelas) }); })
  };
});

/* ---------- BK: Catatan sosial & Konseling (FR-DIS-05) ---------- */
CC.res('catatan-bk', { tabel: 'Catatan_BK', baca: 'SA KS GR OT', tulis: 'SA GR', sub: { baca: ['BK'], tulis: ['BK'] }, prefix: 'CBK', urut: '-tanggal',
  kolom: ['id', 'NIS', 'tanggal', 'kategori', 'catatan', 'tampil_ke_ortu'], wajib: ['NIS', 'kategori', 'catatan'],
  lingkup: function (ctx, rows) { var r = CC.saringNIS(ctx.u, rows); return ctx.u.role === 'OT' ? r.filter(function (x) { return CC.ya(x.tampil_ke_ortu); }).map(function (x) { return { id: x.id, NIS: x.NIS, tanggal: x.tanggal, kategori: x.kategori, catatan: x.catatan, BK: x.BK }; }) : r; },
  isi: function (ctx, row, lama) { if (!lama) { row.BK = ctx.u.nama; row.tanggal = row.tanggal || CC.wib().tgl; } if (row.NIS && !CC.mSiswa()[row.NIS]) throw CC.galat('VALIDATION', 'Siswa tidak dikenal.', { NIS: 'Pilih siswa' }); row.tampil_ke_ortu = CC.ya(row.tampil_ke_ortu) ? 'Y' : 'N'; },
  perkaya: function (ctx, rows) { return CC.perkayaNIS(rows); } });
CC.res('konseling', { tabel: 'Konseling', baca: 'SA KS GR', tulis: 'SA GR', sub: { baca: ['BK'], tulis: ['BK'] }, prefix: 'KSL', urut: '-tanggal',
  kolom: ['id', 'NIS', 'tanggal', 'topik', 'uraian', 'tindak_lanjut', 'status'], wajib: ['NIS', 'topik'],
  isi: function (ctx, row, lama) { if (!lama) { row.BK = ctx.u.nama; row.tanggal = row.tanggal || CC.wib().tgl; row.status = row.status || 'Berjalan'; } },
  perkaya: function (ctx, rows) { return CC.perkayaNIS(rows); } });

/* ---------- v1.5 Konseling BK: konsultasi daring siswa & orang tua ---------- */
CC.isBK = function (u) { return !!u && (u.role === 'SA' || CC.isSub(u, 'BK')); };          // pihak yang melayani konsultasi
CC.konsulTutup = function (r) { return ['Selesai', 'Ditolak', 'Dibatalkan'].indexOf(r.status) >= 0; };
CC.pesanKonsul = function (r) { var a = CC.json(r.percakapan, []); return Array.isArray(a) ? a : []; };
CC.konsulMilik = function (u, r) { return !!u && String(r.id_user) === String(u.id); };
CC.simpanPesan = function (a) {                                                            // 1 sel Sheets maks. 50.000 karakter
  while (a.length > 80 || (a.length > 2 && JSON.stringify(a).length > 45000)) a.splice(1, 1);
  return JSON.stringify(a);
};
CC.konsulRingkas = function (u, r, ms) {
  var a = CC.pesanKonsul(r), akhir = a[a.length - 1] || {}, s = ms[r.NIS] || {}, bk = CC.isBK(u);
  var o = { id: r.id, NIS: r.NIS, _nama: s.nama || r.NIS, _kelas: CC.nKelas(s.kelas) || '', dari: r.dari, nama_pengaju: r.nama_pengaju, kategori: r.kategori, topik: r.topik, preferensi: r.preferensi,
    waktu_usul: r.waktu_usul, status: r.status, jadwal: r.jadwal, tempat: r.tempat, BK: r.BK, dibuat: r.dibuat, diperbarui: r.diperbarui, id_konseling: r.id_konseling, jumlah: a.length,
    terakhir: String(akhir.isi || '').slice(0, 140), terakhir_oleh: akhir.oleh || '', _baru: bk ? (r.baru_untuk === 'BK' && !CC.konsulTutup(r)) : (CC.konsulMilik(u, r) && r.baru_untuk === 'PENGAJU') };
  if (u.role === 'KS') { o.terakhir = ''; o.rahasia = true; }                                // isi percakapan hanya BK & pengaju
  return o;
};
CC.pengajuKonsul = function (r) {                                                          // kontak WA pengaju (ortu = no WA ortu siswa)
  var s = CC.mSiswa()[r.NIS] || {};
  return r.dari === 'OT' ? { nama: s.nama_ortu || r.nama_pengaju, hp: s.no_wa_ortu, email: s.email_ortu } : { nama: s.nama || r.nama_pengaju, hp: s.no_wa, email: '' };
};
CC.ambilKonsul = function (ctx, id, tulis) {
  var r = CC.satu('Konsultasi', id), u = ctx.u;
  if (!r || !(CC.isBK(u) || CC.konsulMilik(u, r) || (!tulis && u.role === 'KS'))) throw CC.galat('NOT_FOUND', 'Konsultasi tidak ditemukan.');
  return r;
};
CC.baca('konsul.list', 'SA KS GR SW OT', function (ctx, p) {
  var u = ctx.u, ms = CC.mSiswa(), staf = CC.isBK(u) || u.role === 'KS', bln = CC.wib().bulan;
  var semua = CC.semua('Konsultasi').filter(function (r) { return staf || CC.konsulMilik(u, r); });
  var rows = p.status ? semua.filter(function (r) { return r.status === p.status; }) : semua;
  var out = CC.urutkan(rows, '-diperbarui').map(function (r) { return CC.konsulRingkas(u, r, ms); });
  var hit = function (f) { return semua.filter(f).length; };
  var res = { rows: out, kategori: CC.KATEGORI_KONSUL, preferensi: CC.PREF_KONSUL, bk: CC.isBK(u), staf: staf,
    stat: { baru: hit(function (r) { return r.status === 'Baru'; }), aktif: hit(function (r) { return !CC.konsulTutup(r); }), dijadwalkan: hit(function (r) { return r.status === 'Dijadwalkan'; }),
      selesai: hit(function (r) { return r.status === 'Selesai'; }), bulanIni: hit(function (r) { return String(r.dibuat).slice(0, 7) === bln; }), belumDibaca: out.filter(function (r) { return r._baru; }).length },
    konselor: CC.semua('Pegawai').filter(function (g) { return g.kategori === 'BK' && (g.status || 'aktif') === 'aktif'; }).map(function (g) { return g.nama; }) };
  if (u.role === 'OT') res.anak = CC.anakOrtu(u).map(function (n) { var s = ms[n] || {}; return { NIS: n, nama: s.nama || n, kelas: CC.nKelas(s.kelas) }; });
  return res;
}, { sub: ['BK'] });
CC.baca('konsul.detail', 'SA KS GR SW OT', function (ctx, p) {
  var r = CC.ambilKonsul(ctx, p.id, false), u = ctx.u;
  if (u.role === 'KS') throw CC.galat('FORBIDDEN', 'Isi konsultasi bersifat rahasia antara Guru BK dan pengaju.');
  var o = CC.konsulRingkas(u, r, CC.mSiswa()), milik = CC.konsulMilik(u, r);
  o.pesan = CC.pesanKonsul(r); o.milik = milik; o.bk = CC.isBK(u) && !milik; o.bisaBalas = !CC.konsulTutup(r);
  return o;
}, { sub: ['BK'] });
CC.tulis('konsul.ajukan', 'SW OT', function (ctx, p) {
  var u = ctx.u, nis = u.role === 'SW' ? String(u.ref) : CC.str(p.NIS) || CC.anakOrtu(u)[0] || '';
  if (u.role === 'OT' && CC.anakOrtu(u).indexOf(nis) < 0) throw CC.galat('FORBIDDEN', 'Pilih putra/putri Anda sendiri.', { NIS: 'Tidak terhubung dengan akun ini' });
  var s = CC.mSiswa()[nis]; if (!s) throw CC.galat('VALIDATION', 'Data siswa tidak ditemukan.', { NIS: 'Pilih siswa' });
  if (CC.KATEGORI_KONSUL.indexOf(p.kategori) < 0) throw CC.galat('VALIDATION', 'Pilih kategori konsultasi.', { kategori: 'Wajib' });
  CC.wajib(p, ['topik', 'pesan']);
  var pesan = CC.str(p.pesan);
  if (pesan.length < 10) throw CC.galat('VALIDATION', 'Ceritakan keperluan Anda minimal 10 karakter.', { pesan: 'Terlalu singkat' });
  var aktif = CC.semua('Konsultasi').filter(function (r) { return CC.konsulMilik(u, r) && !CC.konsulTutup(r); }).length;
  if (aktif >= 3) throw CC.galat('VALIDATION', 'Masih ada 3 konsultasi yang berjalan. Lanjutkan percakapan yang ada atau tunggu hingga selesai.');
  var w = CC.wib(), id = CC.id('KSN'), pref = CC.PREF_KONSUL.indexOf(p.preferensi) >= 0 ? p.preferensi : CC.PREF_KONSUL[0], topik = CC.str(p.topik).slice(0, 120);
  CC.env.db.insert('Konsultasi', [{ id: id, NIS: nis, dari: u.role, id_user: u.id, nama_pengaju: u.nama, kategori: p.kategori, topik: topik, preferensi: pref, waktu_usul: CC.str(p.waktu_usul).slice(0, 80),
    status: 'Baru', jadwal: '', tempat: '', percakapan: CC.simpanPesan([{ oleh: 'PENGAJU', nama: u.nama, isi: pesan.slice(0, 1500), waktu: w.iso }]), baru_untuk: 'BK', BK: '', dibuat: w.iso, diperbarui: w.iso, id_konseling: '' }]);
  CC.audit(ctx, 'AJUKAN KONSULTASI BK', id);                                                // isi percakapan tidak dicatat di audit
  var pengaju = u.role === 'OT' ? u.nama + ' (orang tua)' : u.nama;
  CC.semua('Pegawai').filter(function (g) { return g.kategori === 'BK' && (g.status || 'aktif') === 'aktif'; }).forEach(function (g) {
    CC.notif('KONSUL_BARU', { nama: g.nama, hp: g.no_wa, email: g.email }, { pengaju: pengaju, siswa: s.nama, kelas: CC.nKelas(s.kelas), kategori: p.kategori, topik: topik }, id);
  });
  return { id: id, pesan: 'Konsultasi terkirim. Guru BK akan menanggapi melalui aplikasi.' };
});
CC.tulis('konsul.balas', 'SA GR SW OT', function (ctx, p) {
  var u = ctx.u, r = CC.ambilKonsul(ctx, p.id, true), isi = CC.str(p.isi);
  if (CC.konsulTutup(r)) throw CC.galat('VALIDATION', 'Konsultasi ini sudah ditutup.');
  if (!isi) throw CC.galat('VALIDATION', 'Tulis pesan terlebih dahulu.', { isi: 'Wajib diisi' });
  var w = CC.wib(), sisi = CC.konsulMilik(u, r) ? 'PENGAJU' : 'BK', a = CC.pesanKonsul(r);
  a.push({ oleh: sisi, nama: u.nama, isi: isi.slice(0, 1500), waktu: w.iso });
  var patch = { percakapan: CC.simpanPesan(a), baru_untuk: sisi === 'BK' ? 'PENGAJU' : 'BK', diperbarui: w.iso };
  if (sisi === 'BK') { if (r.status === 'Baru') patch.status = 'Diproses'; if (!r.BK) patch.BK = u.nama; }
  CC.env.db.update('Konsultasi', r.id, patch);
  if (sisi === 'BK') CC.notif('KONSUL_BALAS', CC.pengajuKonsul(r), { topik: r.topik, bk: u.nama, status: patch.status || r.status }, r.id);
  return { status: patch.status || r.status, jumlah: a.length };
}, { sub: ['BK'] });
CC.tulis('konsul.jadwal', 'SA GR', function (ctx, p) {
  var u = ctx.u, r = CC.ambilKonsul(ctx, p.id, true);
  if (CC.konsulTutup(r)) throw CC.galat('VALIDATION', 'Konsultasi ini sudah ditutup.');
  var jd = CC.str(p.jadwal).replace('T', ' ').slice(0, 16);
  if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(jd)) throw CC.galat('VALIDATION', 'Isi tanggal dan jam pertemuan.', { jadwal: 'Format tanggal & jam' });
  CC.wajib(p, ['tempat']);
  var w = CC.wib(), tempat = CC.str(p.tempat).slice(0, 120), label = CC.HARI[new Date(jd.slice(0, 10) + 'T00:00:00Z').getUTCDay()] + ', ' + CC.tglLabel(jd) + ' pukul ' + jd.slice(11);
  var a = CC.pesanKonsul(r); a.push({ oleh: 'SISTEM', nama: u.nama, isi: 'Dijadwalkan: ' + label + ' · ' + tempat + (CC.str(p.catatan) ? '\n' + CC.str(p.catatan).slice(0, 500) : ''), waktu: w.iso });
  CC.env.db.update('Konsultasi', r.id, { status: 'Dijadwalkan', jadwal: jd, tempat: tempat, BK: r.BK || u.nama, percakapan: CC.simpanPesan(a), baru_untuk: 'PENGAJU', diperbarui: w.iso });
  CC.notif('KONSUL_JADWAL', CC.pengajuKonsul(r), { topik: r.topik, jadwal: label, tempat: tempat, bk: r.BK || u.nama, catatan: CC.str(p.catatan).slice(0, 300) }, r.id);
  CC.audit(ctx, 'JADWALKAN KONSULTASI BK', r.id, { status: r.status }, { status: 'Dijadwalkan', jadwal: jd });
  return { status: 'Dijadwalkan', jadwal: jd };
}, { sub: ['BK'] });
CC.tulis('konsul.tutup', 'SA GR SW OT', function (ctx, p) {
  var u = ctx.u, r = CC.ambilKonsul(ctx, p.id, true), milik = CC.konsulMilik(u, r), st = p.status;
  if (CC.konsulTutup(r)) throw CC.galat('VALIDATION', 'Konsultasi ini sudah ditutup.');
  if (milik ? st !== 'Dibatalkan' : ['Selesai', 'Ditolak'].indexOf(st) < 0) throw CC.galat('VALIDATION', milik ? 'Pengaju hanya dapat membatalkan konsultasi.' : 'Pilih status Selesai atau Ditolak.');
  var catatan = CC.str(p.catatan).slice(0, 1000);
  if (st === 'Ditolak' && !catatan) throw CC.galat('VALIDATION', 'Tuliskan alasan/arahan untuk pengaju.', { catatan: 'Wajib saat menolak' });
  var w = CC.wib(), a = CC.pesanKonsul(r), patch = { status: st, diperbarui: w.iso, baru_untuk: milik ? 'BK' : 'PENGAJU' };
  if (!milik && !r.BK) patch.BK = u.nama;
  if (!milik && st === 'Selesai' && (p.catat_sesi === true || CC.ya(p.catat_sesi))) {
    patch.id_konseling = CC.id('KSL');
    CC.env.db.insert('Konseling', [{ id: patch.id_konseling, NIS: r.NIS, tanggal: w.tgl, topik: r.topik, uraian: catatan || ('Konsultasi daring (' + r.kategori + ') dari ' + (r.dari === 'OT' ? 'orang tua' : 'siswa') + '.'), tindak_lanjut: CC.str(p.tindak_lanjut).slice(0, 500), BK: u.nama, status: 'Selesai' }]);
  }
  a.push({ oleh: 'SISTEM', nama: u.nama, isi: (st === 'Selesai' ? 'Konsultasi selesai.' : st === 'Ditolak' ? 'Konsultasi tidak dapat dilanjutkan.' : 'Konsultasi dibatalkan oleh pengaju.') + (catatan ? '\n' + catatan : ''), waktu: w.iso });
  patch.percakapan = CC.simpanPesan(a);
  CC.env.db.update('Konsultasi', r.id, patch);
  if (!milik) CC.notif('KONSUL_BALAS', CC.pengajuKonsul(r), { topik: r.topik, bk: u.nama, status: st }, r.id);
  CC.audit(ctx, 'TUTUP KONSULTASI BK', r.id, { status: r.status }, { status: st, sesi: patch.id_konseling || '' });
  return { status: st, id_konseling: patch.id_konseling || '' };
}, { sub: ['BK'] });
CC.tulis('konsul.dibaca', 'SA GR SW OT', function (ctx, p) {
  var u = ctx.u, r = CC.ambilKonsul(ctx, p.id, true), sisi = CC.konsulMilik(u, r) ? 'PENGAJU' : 'BK';
  if (r.baru_untuk === sisi) CC.env.db.update('Konsultasi', r.id, { baru_untuk: '' });
  return { ok: true };
}, { sub: ['BK'] });

/* ---------- v1.5 Home Visit (kunjungan rumah) ---------- */
CC.res('home-visit', { tabel: 'Home_Visit', baca: 'SA KS GR OT', tulis: 'SA GR', sub: { baca: ['BK'], tulis: ['BK'] }, prefix: 'HV', urut: '-tanggal',
  kolom: ['id', 'NIS', 'tanggal', 'jam', 'alamat', 'tujuan', 'petugas', 'yang_ditemui', 'hubungan', 'hasil', 'kesepakatan', 'tindak_lanjut', 'dokumentasi', 'status'], wajib: ['NIS', 'tanggal', 'tujuan'],
  lingkup: function (ctx, rows) {
    if (ctx.u.role !== 'OT') return rows;
    var a = CC.anakOrtu(ctx.u);
    return rows.filter(function (r) { return a.indexOf(String(r.NIS)) >= 0 && r.status !== 'Dibatalkan'; })
      .map(function (r) { return { id: r.id, NIS: r.NIS, tanggal: r.tanggal, jam: r.jam, tujuan: r.tujuan, petugas: r.petugas, status: r.status, kesepakatan: r.status === 'Selesai' ? r.kesepakatan : '' }; });
  },
  bolehHapus: function (ctx, r) { return ctx.u.role === 'SA' || r.status !== 'Selesai'; },
  isi: function (ctx, row, lama) {
    var g = Object.assign({}, lama || {}, row), s = CC.mSiswa()[g.NIS];
    if (!s) throw CC.galat('VALIDATION', 'Siswa tidak dikenal.', { NIS: 'Pilih siswa' });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(g.tanggal))) throw CC.galat('VALIDATION', 'Tanggal tidak valid.', { tanggal: 'Format tanggal' });
    if (g.jam && !/^\d{2}:\d{2}$/.test(String(g.jam))) throw CC.galat('VALIDATION', 'Jam tidak valid.', { jam: 'Format JJ:MM' });
    row.status = CC.STATUS_HV.indexOf(g.status) >= 0 ? g.status : 'Direncanakan';
    if (row.status === 'Selesai' && !CC.str(g.hasil)) throw CC.galat('VALIDATION', 'Isi hasil kunjungan sebelum menandai Selesai.', { hasil: 'Wajib saat Selesai' });
    if (g.dokumentasi && !/^https:\/\/[^\s<>"']+$/i.test(String(g.dokumentasi))) throw CC.galat('VALIDATION', 'Tautan dokumentasi harus diawali https://', { dokumentasi: 'Tautan tidak valid' });
    if (!CC.str(g.alamat)) row.alamat = s.alamat || '';
    if (!CC.str(g.petugas)) row.petugas = ctx.u.nama;
    if (!lama) row.dibuat_oleh = ctx.u.nama;
    if (row.status === 'Direncanakan' && g.tanggal >= CC.wib().tgl && (!lama || lama.diberitahu !== 'Y' || lama.tanggal !== g.tanggal || lama.jam !== g.jam)) { row.diberitahu = 'Y'; ctx._kabariHV = true; }
  },
  setelah: function (ctx, row, lama, aksi) {
    if (aksi === 'hapus' || !ctx._kabariHV) return;
    var s = CC.mSiswa()[row.NIS] || {};
    CC.notif('HOME_VISIT', { nama: s.nama_ortu || ('Wali ' + s.nama), hp: s.no_wa_ortu, email: s.email_ortu }, { siswa: s.nama, kelas: CC.nKelas(s.kelas), tanggal: CC.HARI[new Date(row.tanggal + 'T00:00:00Z').getUTCDay()] + ', ' + CC.tglLabel(row.tanggal),
      jam: row.jam ? ' pukul ' + row.jam : '', tujuan: row.tujuan, petugas: row.petugas, sekolah: CC.cfg('NAMA_SEKOLAH') }, row.id);
  },
  perkaya: function (ctx, rows) { var ms = CC.mSiswa(); return CC.perkayaNIS(rows).map(function (r) { if (ctx.u.role !== 'OT') r._ortu = (ms[r.NIS] || {}).nama_ortu || ''; return r; }); } });

/* ---------- v1.5 Pemantapan Bakat & Minat (angket siswa + rekomendasi BK) ---------- */
CC.res('bakat-minat', { tabel: 'Bakat_Minat', baca: 'SA KS WK GR SW OT', tulis: 'SA GR SW', sub: { baca: ['BK', 'WALI'], tulis: ['BK'] }, prefix: 'BMT', urut: '-diperbarui',
  kolom: ['id', 'NIS', 'tanggal', 'bakat', 'minat', 'prestasi', 'ekskul', 'mapel_unggul', 'cita_cita', 'rencana_jurusan', 'rencana_kuliah', 'jalur_lanjut', 'hasil_tes', 'rekomendasi_bk'], wajib: ['NIS'],
  lingkup: CC.L.nis(),
  bolehUbah: function (ctx, r) { return ctx.u.role !== 'SW' || (String(r.NIS) === String(ctx.u.ref) && r.status !== 'Direkomendasikan'); },
  bolehHapus: function (ctx) { return ctx.u.role !== 'SW'; },
  isi: function (ctx, row, lama) {
    var u = ctx.u, w = CC.wib();
    if (u.role === 'SW') { row.NIS = String(u.ref); delete row.hasil_tes; delete row.rekomendasi_bk; }
    var g = Object.assign({}, lama || {}, row);
    if (!CC.mSiswa()[g.NIS]) throw CC.galat('VALIDATION', 'Siswa tidak dikenal.', { NIS: 'Pilih siswa' });
    if (lama && String(row.NIS || lama.NIS) !== String(lama.NIS)) throw CC.galat('VALIDATION', 'Siswa pada data ini tidak dapat diganti.');
    if (g.rencana_jurusan && CC.JURUSAN_SMA.indexOf(g.rencana_jurusan) < 0) throw CC.galat('VALIDATION', 'Pilihan jurusan tidak dikenal.', { rencana_jurusan: 'Pilih dari daftar' });
    if (g.jalur_lanjut && CC.JALUR_LANJUT.indexOf(g.jalur_lanjut) < 0) throw CC.galat('VALIDATION', 'Jalur studi lanjut tidak dikenal.', { jalur_lanjut: 'Pilih dari daftar' });
    ['bakat', 'minat', 'prestasi', 'ekskul', 'mapel_unggul', 'cita_cita', 'rencana_kuliah', 'hasil_tes', 'rekomendasi_bk'].forEach(function (k) { if (typeof row[k] === 'string') row[k] = row[k].slice(0, 600); });
    var ta = lama ? lama.tahun_ajaran : CC.cfg('TA_AKTIF');
    if (!lama && CC.semua('Bakat_Minat').some(function (r) { return String(r.NIS) === String(g.NIS) && r.tahun_ajaran === ta; })) throw CC.galat('VALIDATION', 'Angket bakat & minat siswa ini untuk tahun ajaran ' + ta + ' sudah ada. Silakan ubah data yang ada.');
    row.tahun_ajaran = ta; row.tanggal = g.tanggal || w.tgl; row.diperbarui = w.iso;
    if (u.role === 'SW') { if (!lama) row.status = 'Diisi Siswa'; }
    else if (CC.str(g.rekomendasi_bk)) { row.status = 'Direkomendasikan'; row.BK = u.nama; }
    else if (!lama) row.status = 'Dicatat BK';
  },
  perkaya: function (ctx, rows) { var mk = CC.mKelas(); return CC.perkayaNIS(rows).map(function (r) { r._tingkat = (mk[r._id_kelas] || {}).tingkat || ''; return r; }); } });

/* ---------- v1.5 Kumpulan surat BK (arsip bernomor; isi cetak dirakit di peramban) ---------- */
CC.ROMAWI_BULAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
CC.nomorSuratBK = function (jenis, tgl) {
  var th = String(tgl).slice(0, 4), maks = 0;
  CC.semua('Surat_BK').forEach(function (r) { var m = String(r.nomor).match(/^(\d+)\/.*\/(\d{4})$/); if (m && m[2] === th) maks = Math.max(maks, +m[1]); });
  return ('00' + (maks + 1)).slice(-3) + '/BK-' + CC.SURAT_BK[jenis].kode + '/SMA-MP/' + CC.ROMAWI_BULAN[+String(tgl).slice(5, 7) - 1] + '/' + th;
};
CC.res('surat-bk', { tabel: 'Surat_BK', baca: 'SA KS GR', tulis: 'SA GR', sub: { baca: ['BK'], tulis: ['BK'] }, prefix: 'SBK', urut: '-dibuat',
  kolom: ['id', 'jenis', 'NIS', 'tanggal', 'perihal', 'data'], wajib: ['jenis', 'NIS'],
  isi: function (ctx, row, lama) {
    var jenis = lama ? lama.jenis : row.jenis;
    if (!CC.SURAT_BK[jenis]) throw CC.galat('VALIDATION', 'Jenis surat tidak dikenal.', { jenis: 'Pilih jenis' });
    if (lama && row.jenis && row.jenis !== lama.jenis) throw CC.galat('VALIDATION', 'Jenis surat tidak dapat diubah.');
    var nis = row.NIS || (lama && lama.NIS); if (!CC.mSiswa()[nis]) throw CC.galat('VALIDATION', 'Siswa tidak dikenal.', { NIS: 'Pilih siswa' });
    if (row.data !== undefined) {
      var d = typeof row.data === 'string' ? row.data : JSON.stringify(row.data || {});
      if (d.length > 8000) throw CC.galat('VALIDATION', 'Isian surat terlalu panjang.');
      try { JSON.parse(d || '{}'); } catch (e) { throw CC.galat('VALIDATION', 'Isian surat tidak valid.'); }
      row.data = d;
    }
    if (row.tanggal && !/^\d{4}-\d{2}-\d{2}$/.test(String(row.tanggal))) throw CC.galat('VALIDATION', 'Tanggal surat tidak valid.', { tanggal: 'Format tanggal' });
    if (!lama) {
      var w = CC.wib(); row.tanggal = row.tanggal || w.tgl;
      row.nomor = CC.nomorSuratBK(jenis, row.tanggal); row.dibuat_oleh = ctx.u.nama; row.dibuat = w.iso; row.perihal = CC.str(row.perihal) || CC.SURAT_BK[jenis].label;
    }
  },
  perkaya: function (ctx, rows) { return CC.perkayaNIS(rows).map(function (r) { r._label = (CC.SURAT_BK[r.jenis] || {}).label || r.jenis; return r; }); } });
/* data siswa ringkas untuk mengisi otomatis format surat BK */
CC.baca('bk.profil', 'SA KS GR', function (ctx, p) {
  var s = CC.mSiswa()[p.NIS]; if (!s) throw CC.galat('NOT_FOUND', 'Siswa tidak ditemukan.');
  var k = CC.mKelas()[s.kelas] || {}, mp = CC.mPegawai(), wali = mp[k.wali_kelas] || {}, rek = CC.satu('Poin_Rekap', s.NIS) || {}, mj = {}, saya = mp[ctx.u.ref] || {};
  CC.semua('Jenis_Pelanggaran').forEach(function (j) { mj[j.id] = j.nama; });
  if (CC.JENIS_TELAT) mj[CC.JENIS_TELAT.id] = mj[CC.JENIS_TELAT.id] || CC.JENIS_TELAT.nama;
  var pel = CC.urutkan(CC.semua('Pelanggaran').filter(function (x) { return String(x.NIS) === String(s.NIS) && CC.num(x.poin) > 0; }), '-tanggal').slice(0, 12)
    .map(function (x) { return { tanggal: x.tanggal, nama: mj[x.id_jenis] || x.id_jenis, poin: CC.num(x.poin) }; });
  var dari = function (t, urut) { return CC.urutkan(CC.semua(t).filter(function (x) { return String(x.NIS) === String(s.NIS); }), urut); };
  return { siswa: { NIS: s.NIS, NISN: s.NISN, nama: s.nama, jenis_kelamin: s.jenis_kelamin, ttl: [s.tempat_lahir, CC.tglLabel(s.tgl_lahir)].filter(Boolean).join(', '), kelas: CC.nKelas(s.kelas), tingkat: k.tingkat || '',
      program: s.program || '', alamat: s.alamat || '', nama_ortu: s.nama_ortu || '', no_wa_ortu: s.no_wa_ortu || '', cita_cita: s.cita_cita || '' },
    wali: { nama: wali.nama || '', nip: wali.NIP || '' }, petugas: { nama: ctx.u.nama, nip: saya.NIP || '' },
    poin: CC.num(rek.total_poin), level_sp: rek.level_sp_terakhir || '', pelanggaran: pel,
    bakat: dari('Bakat_Minat', '-diperbarui')[0] || null, homevisit: dari('Home_Visit', '-tanggal'),
    sp: dari('SP', '-tanggal').filter(function (x) { return x.status === 'Terbit'; }).map(function (x) { return { nomor: x.nomor, tingkat: x.tingkat, tanggal: x.tgl_setuju || x.tanggal }; }) };
}, { sub: ['BK'] });

/* ---------- Anti-Bullying (identitas anonim TIDAK disimpan) ---------- */
CC.R_BULLY = 'SA KS WK GR';
CC.cekAksesBully = function (ctx) { if (!(ctx.u.role === 'SA' || ctx.u.role === 'KS' || CC.isSub(ctx.u, 'BK') || CC.isSub(ctx.u, 'KESISWAAN'))) throw CC.galat('FORBIDDEN', 'Hanya BK, Kesiswaan, Kepala Sekolah, dan Super Admin.'); };
CC.tulis('bully.lapor', 'SW', function (ctx, p) {
  if (CC.KATEGORI_BULLY.indexOf(p.kategori) < 0) throw CC.galat('VALIDATION', 'Pilih kategori.', { kategori: 'Wajib' });
  CC.wajib(p, ['kronologi', 'lokasi_kejadian']);
  if (CC.str(p.kronologi).length < 20) throw CC.galat('VALIDATION', 'Ceritakan kronologi minimal 20 karakter.', { kronologi: 'Terlalu singkat' });
  var anonim = p.anonim === true || CC.ya(p.anonim), kode = 'TKT-' + CC.env.acak(8, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789');
  var bukti = p._berkas ? CC.simpanBerkas(p._berkas, 'BUKTI_ANTIBULLYING', ctx) : '';
  CC.env.db.insert('Laporan', [{ kode_tiket: kode, tanggal: CC.wib().tgl, kategori: p.kategori, kronologi: CC.str(p.kronologi), lokasi_kejadian: CC.str(p.lokasi_kejadian), waktu_kejadian: CC.str(p.waktu_kejadian),
    terlapor: CC.str(p.terlapor), anonim: anonim ? 'Y' : 'N', id_pelapor_terenkripsi: anonim ? '' : CC.env.enkripsi(ctx.u.id + '|' + ctx.u.ref), bukti_id: bukti, tingkat: '', status: 'Baru', penanggung_jawab: '', diperbarui: CC.wib().iso }]);
  /* Audit TANPA identitas untuk laporan anonim (FR-BUL-02) */
  CC.audit(anonim ? { anonim: true } : ctx, 'LAPOR BULLYING', kode);
  CC.semua('Pegawai').filter(function (g) { return g.kategori === 'BK'; }).forEach(function (g) { CC.notif('BULLYING_BARU', { nama: g.nama, hp: g.no_wa, email: g.email }, { kode: kode, kategori: p.kategori }, kode); });
  return { kode_tiket: kode, pesan: 'Laporan diterima. Simpan kode tiket untuk memantau status.' };
});
CC.baca('bully.cek', 'SW', function (ctx, p) {
  var l = CC.satu('Laporan', CC.str(p.kode).toUpperCase()); if (!l) throw CC.galat('NOT_FOUND', 'Kode tiket tidak ditemukan.');
  var tl = CC.semua('Tindak_Lanjut').filter(function (t) { return t.kode_tiket === l.kode_tiket; }).length;
  return { kode_tiket: l.kode_tiket, tanggal: l.tanggal, kategori: l.kategori, status: l.status, diperbarui: l.diperbarui, tindakLanjut: tl };
});
CC.baca('bully.saya', 'SW', function (ctx) {
  var kunci = ctx.u.id + '|' + ctx.u.ref;
  return CC.semua('Laporan').filter(function (l) { return l.anonim !== 'Y' && l.id_pelapor_terenkripsi && CC.env.dekripsi(l.id_pelapor_terenkripsi) === kunci; })
    .map(function (l) { return { kode_tiket: l.kode_tiket, tanggal: l.tanggal, kategori: l.kategori, status: l.status }; });
});
CC.baca('bully.list', CC.R_BULLY, function (ctx, p) {
  CC.cekAksesBully(ctx); CC.audit(ctx, 'AKSES DATA BULLYING', 'daftar');
  var rows = CC.semua('Laporan'); if (p.status) rows = rows.filter(function (r) { return r.status === p.status; });
  return { stat: { baru: rows.filter(function (r) { return r.status === 'Baru'; }).length, proses: rows.filter(function (r) { return ['Investigasi', 'Diproses'].indexOf(r.status) >= 0; }).length,
      menunggu: rows.filter(function (r) { return r.status === 'Menunggu Persetujuan KS'; }).length, selesai: rows.filter(function (r) { return r.status === 'Selesai'; }).length,
      lewat3: rows.filter(function (r) { return r.status === 'Baru' && CC.selisihHari(r.tanggal, CC.wib().tgl) > 3; }).length },
    rows: CC.urutkan(rows, '-tanggal').map(function (r) { var o = Object.assign({}, r); o.pelapor = r.anonim === 'Y' ? 'Anonim' : 'Teridentifikasi (terenkripsi)'; delete o.id_pelapor_terenkripsi; return o; }) };
});
CC.baca('bully.detail', CC.R_BULLY, function (ctx, p) {
  CC.cekAksesBully(ctx); var l = CC.satu('Laporan', p.kode); if (!l) throw CC.galat('NOT_FOUND', 'Laporan tidak ditemukan.');
  CC.audit(ctx, 'AKSES DATA BULLYING', l.kode_tiket);
  var o = Object.assign({}, l); o.pelapor = l.anonim === 'Y' ? 'Anonim' : 'Teridentifikasi (terenkripsi)'; delete o.id_pelapor_terenkripsi;
  return { laporan: o, tindak: CC.semua('Tindak_Lanjut').filter(function (t) { return t.kode_tiket === l.kode_tiket; }), persetujuan: CC.semua('Persetujuan_KS').filter(function (t) { return t.kode_tiket === l.kode_tiket; }) };
});
CC.tulis('bully.ungkap', 'SA KS WK GR', function (ctx, p) {
  CC.cekAksesBully(ctx); CC.wajib(p, ['alasan']);
  var l = CC.satu('Laporan', p.kode); if (!l) throw CC.galat('NOT_FOUND', 'Laporan tidak ditemukan.');
  if (l.anonim === 'Y' || !l.id_pelapor_terenkripsi) throw CC.galat('VALIDATION', 'Laporan anonim — identitas pelapor tidak pernah disimpan.');
  var ref = String(CC.env.dekripsi(l.id_pelapor_terenkripsi) || '').split('|')[1], s = CC.mSiswa()[ref] || {};
  CC.audit(ctx, 'BUKA IDENTITAS PELAPOR', l.kode_tiket, null, { alasan: p.alasan });
  return { nama: s.nama || '-', kelas: CC.nKelas(s.kelas), NIS: ref };
});
CC.tulis('bully.tindak', CC.R_BULLY, function (ctx, p) {
  CC.cekAksesBully(ctx); CC.wajib(p, ['kode', 'tindakan']);
  var l = CC.satu('Laporan', p.kode); if (!l) throw CC.galat('NOT_FOUND', 'Laporan tidak ditemukan.');
  if (l.status === 'Selesai') throw CC.galat('VALIDATION', 'Laporan sudah selesai.');
  var tingkat = p.tingkat || l.tingkat, status = p.status || 'Investigasi';
  if (status === 'Selesai' && tingkat === 'Berat' && ctx.u.role !== 'KS' && ctx.u.role !== 'SA') status = 'Menunggu Persetujuan KS';
  CC.env.db.insert('Tindak_Lanjut', [{ id: CC.id('TLJ'), kode_tiket: l.kode_tiket, tanggal: CC.wib().iso, penanggung_jawab: ctx.u.nama, tindakan: CC.str(p.tindakan), hasil: CC.str(p.hasil) }]);
  CC.env.db.update('Laporan', l.kode_tiket, { status: status, tingkat: tingkat, penanggung_jawab: l.penanggung_jawab || ctx.u.nama, diperbarui: CC.wib().iso });
  CC.audit(ctx, 'TINDAK LANJUT BULLYING', l.kode_tiket, { status: l.status }, { status: status, tingkat: tingkat });
  return { status: status };
});
CC.tulis('bully.setujui', 'SA KS', function (ctx, p) {
  var l = CC.satu('Laporan', p.kode); if (!l) throw CC.galat('NOT_FOUND', 'Laporan tidak ditemukan.');
  if (['Disetujui', 'Ditolak'].indexOf(p.keputusan) < 0) throw CC.galat('VALIDATION', 'Keputusan Disetujui/Ditolak.');
  CC.env.db.insert('Persetujuan_KS', [{ id: CC.id('PKS'), kode_tiket: l.kode_tiket, keputusan: p.keputusan, catatan: CC.str(p.catatan), tanggal: CC.wib().iso }]);
  var st = p.keputusan === 'Disetujui' ? 'Selesai' : 'Investigasi';
  CC.env.db.update('Laporan', l.kode_tiket, { status: st, diperbarui: CC.wib().iso }); CC.audit(ctx, 'PERSETUJUAN KS BULLYING', l.kode_tiket, null, { keputusan: p.keputusan });
  return { status: st };
});
