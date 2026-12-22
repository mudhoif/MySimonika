/* =====================================================================
 * SIMONIKA v1.6 — SUPERVISI AKADEMIK (sub-menu E-Kinerja)
 * Alur per guru per semester:
 *  1. SEBELUM  : guru mengunggah tautan administrasi pembelajaran → Diajukan
 *                pengawas/pimpinan memverifikasi tiap dokumen + NILAI & CATATAN
 *                (nilai ini otomatis masuk SKP "Menyusun perangkat pembelajaran")
 *  2. PROSES   : hanya guru yang administrasinya LENGKAP & terverifikasi yang
 *                dapat dijadwalkan (tanggal, jam, tempat, kelas, mapel, supervisor)
 *                dan MENERIMA pengumuman supervisi (in-app + WA)
 *  3. PENILAIAN: instrumen observasi skor 1–4 → nilai, predikat, catatan,
 *                tindak lanjut (masuk SKP "Melaksanakan pembelajaran")
 *  4. SK       : guru yang selesai mendapat Surat Keterangan Telah Melaksanakan
 *                Supervisi bernomor agenda TU (arsip di Berkasku › Berkas Surat)
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};
CC.ADM_SUPERVISI = [
  { k: 'kaldik', l: 'Kalender Pendidikan', w: 1 }, { k: 'prota', l: 'Program Tahunan (Prota)', w: 1 }, { k: 'promes', l: 'Program Semester (Promes)', w: 1 },
  { k: 'atp', l: 'Alur Tujuan Pembelajaran (ATP) / Silabus', w: 1 }, { k: 'modul', l: 'Modul Ajar / RPP', w: 1 }, { k: 'bahan', l: 'Bahan Ajar & Media Pembelajaran', w: 1 },
  { k: 'jurnal', l: 'Jurnal / Agenda Mengajar', w: 1 }, { k: 'hadir', l: 'Daftar Hadir Peserta Didik', w: 1 }, { k: 'nilai', l: 'Instrumen Penilaian & Daftar Nilai', w: 1 },
  { k: 'kktp', l: 'Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)', w: 1 }, { k: 'analisis', l: 'Analisis Asesmen, Remedial & Pengayaan', w: 0 }, { k: 'lain', l: 'Dokumen pendukung lain', w: 0 }
];
CC.INSTRUMEN_SUPERVISI = [
  { g: 'A. Pendahuluan', k: 'a1', l: 'Apersepsi dan motivasi belajar' }, { g: 'A. Pendahuluan', k: 'a2', l: 'Menyampaikan tujuan & langkah pembelajaran' },
  { g: 'B. Kegiatan Inti', k: 'b1', l: 'Penguasaan materi pembelajaran' }, { g: 'B. Kegiatan Inti', k: 'b2', l: 'Penerapan model/strategi pembelajaran yang mendidik' },
  { g: 'B. Kegiatan Inti', k: 'b3', l: 'Pemanfaatan media & sumber belajar' }, { g: 'B. Kegiatan Inti', k: 'b4', l: 'Pelibatan aktif peserta didik (diferensiasi)' },
  { g: 'B. Kegiatan Inti', k: 'b5', l: 'Pengelolaan kelas & waktu' }, { g: 'B. Kegiatan Inti', k: 'b6', l: 'Penggunaan bahasa yang baik, benar & santun' },
  { g: 'C. Penutup', k: 'c1', l: 'Refleksi dan kesimpulan bersama peserta didik' }, { g: 'C. Penutup', k: 'c2', l: 'Asesmen/penilaian proses dan hasil' },
  { g: 'C. Penutup', k: 'c3', l: 'Tindak lanjut (tugas, remedial, pengayaan)' },
  { g: 'D. Al-Islam & Kemuhammadiyahan', k: 'd1', l: 'Integrasi nilai Islam & Kemuhammadiyahan dalam materi' }, { g: 'D. Al-Islam & Kemuhammadiyahan', k: 'd2', l: 'Keteladanan & pembiasaan (doa, adab, disiplin)' }
];
CC.SKOR_SUPERVISI = { 1: 'Kurang', 2: 'Cukup', 3: 'Baik', 4: 'Amat Baik' };
CC.predikatSupervisi = function (n) { n = +n; return n >= 91 ? 'Amat Baik' : n >= 81 ? 'Baik' : n >= 71 ? 'Cukup' : 'Kurang'; };
CC.TAHAP_SUPERVISI = ['Belum', 'Draft', 'Diajukan', 'Perlu Revisi', 'Terverifikasi', 'Terjadwal', 'Selesai'];
CC.tautanAman = function (v) { v = CC.str(v); if (!v) return ''; return /^https:\/\/[^\s<>"']{4,490}$/i.test(v) ? v : null; };
CC.guruSupervisi = function () {
  return CC.semua('Pegawai').filter(function (g) { return (g.status || 'aktif') === 'aktif' && g.kategori !== 'Pimpinan' && CC.grupPegawai(g) === 'Guru'; })
    .sort(function (a, b) { return a.nama < b.nama ? -1 : 1; });
};
CC.admSupervisi = function (r) { return CC.json(r && r.adm, {}); };
CC.kelengkapanAdm = function (adm) {
  var wajib = CC.ADM_SUPERVISI.filter(function (x) { return x.w; }), isi = 0, ok = 0, kurang = [];
  wajib.forEach(function (x) { var d = adm[x.k] || {}; if (d.u) isi++; else kurang.push(x.l); if (d.u && d.v === 'ok') ok++; });
  return { wajib: wajib.length, isi: isi, ok: ok, lengkap: isi === wajib.length, kurang: kurang };
};
CC.rekamSupervisi = function (NIP, per) { return CC.semua('Supervisi').filter(function (r) { return String(r.NIP) === String(NIP) && r.periode === per; })[0] || null; };
/* tampilan satu rekam (dipakai guru & penilai) */
CC.tampilSupervisi = function (r, pg) {
  var adm = CC.admSupervisi(r), k = CC.kelengkapanAdm(adm), sup = r && r.nip_supervisor ? CC.mPegawai()[r.nip_supervisor] : null;
  return {
    id: r ? r.id : '', NIP: pg.NIP, nama: pg.nama, jabatan: pg.jabatan || '', foto_id: pg.foto_id || '', no_wa: pg.no_wa || '',
    status: r ? r.status || 'Draft' : 'Belum', adm: adm, kelengkapan: k,
    nilai_adm: r ? r.nilai_adm : '', catatan_adm: r ? r.catatan_adm : '', penilai_adm: r ? r.penilai_adm : '', tgl_adm: r ? r.tgl_adm : '',
    tanggal: r ? r.tanggal : '', jam: r ? r.jam : '', tempat: r ? r.tempat : '', kelas: r ? r.kelas : '', mapel: r ? r.mapel : '',
    supervisor: r ? (sup ? sup.nama : r.supervisor) : '', nip_supervisor: r ? r.nip_supervisor : '', diumumkan: r ? r.diumumkan : '',
    skor: r ? CC.json(r.skor, {}) : {}, nilai: r ? r.nilai : '', predikat: r ? r.predikat : '', catatan: r ? r.catatan : '', tindak_lanjut: r ? r.tindak_lanjut : '',
    tgl_obs: r ? r.tgl_obs : '', no_sk: r ? r.no_sk : '', tgl_sk: r ? r.tgl_sk : ''
  };
};
/* nilai supervisi → SKP guru (status Valid, dinilai pengawas/pimpinan) agar tampil di E-Kinerja & kurva SKP */
CC.skpDariSupervisi = function (ctx, NIP, per, indikator, uraian, realisasi, nilai, catatan) {
  var ada = CC.semua('SKP').filter(function (s) { return String(s.NIP) === String(NIP) && s.periode === per && s.indikator === indikator && /\[Supervisi\]/.test(s.uraian); })[0];
  var patch = { realisasi: realisasi, nilai: nilai, status: 'Valid', penilai: ctx.u.nama + ' (' + CC.labelPeran(ctx.u) + ')', catatan: CC.str(catatan), diperbarui: CC.wib().iso };
  if (ada) CC.env.db.update('SKP', ada.id, patch);
  else CC.env.db.insert('SKP', [Object.assign({ id: CC.id('SKP'), NIP: NIP, periode: per, indikator: indikator, uraian: '[Supervisi] ' + uraian, target: '100', bukti_id: '' }, patch)]);
};
CC.bukanDiriSendiri = function (ctx, NIP) { if (ctx.u.role !== 'SA' && ctx.u.ref && String(NIP) === String(ctx.u.ref)) throw CC.galat('FORBIDDEN', 'Anda tidak dapat menyupervisi/menilai diri sendiri.'); };

CC.baca('supervisi.data', 'SA KS WK KY PP GR', function (ctx, p) {
  var per = CC.str(p.periode) || CC.periodeKini(), u = ctx.u, penilai = CC.penilaiKinerja(u), out = {
    periode: per, labelPeriode: CC.labelPeriode(per), adm: CC.ADM_SUPERVISI, instrumen: CC.INSTRUMEN_SUPERVISI, skor: CC.SKOR_SUPERVISI, penilai: penilai
  };
  var adaPer = {}; adaPer[CC.periodeKini()] = 1; CC.semua('Supervisi').forEach(function (r) { if (r.periode) adaPer[r.periode] = 1; });
  out.daftarPeriode = Object.keys(adaPer).sort().reverse();
  var mp = CC.mPegawai();
  if (u.ref && mp[u.ref] && CC.grupPegawai(mp[u.ref]) === 'Guru' && mp[u.ref].kategori !== 'Pimpinan') out.saya = CC.tampilSupervisi(CC.rekamSupervisi(u.ref, per), mp[u.ref]);
  if (penilai) {
    var r = CC.semua('Supervisi').filter(function (x) { return x.periode === per; }), peta = {};
    r.forEach(function (x) { peta[x.NIP] = x; });
    out.daftar = CC.guruSupervisi().filter(function (g) { return u.role === 'SA' || String(g.NIP) !== String(u.ref); }).map(function (g) { return CC.tampilSupervisi(peta[g.NIP], g); });
    var st = {}; CC.TAHAP_SUPERVISI.forEach(function (t) { st[t] = 0; }); out.daftar.forEach(function (d) { st[d.status] = (st[d.status] || 0) + 1; });
    out.ringkas = st;
    out.supervisor = CC.semua('Pegawai').filter(function (g) { return (g.status || 'aktif') === 'aktif' && (g.kategori === 'Pimpinan' || /kepala|wakil|wakasek|pengawas|yayasan|koordinator/i.test(g.jabatan || '')); })
      .map(function (g) { return { NIP: g.NIP, nama: g.nama, jabatan: g.jabatan || '' }; });
  }
  return out;
});

/* 1a. Guru: simpan tautan administrasi (& ajukan untuk diverifikasi) */
CC.tulis('supervisi.simpanAdm', 'SA KS WK KY PP GR', function (ctx, p) {
  var NIP = ctx.u.ref, pg = CC.mPegawai()[NIP]; if (!pg) throw CC.galat('VALIDATION', 'Akun belum terhubung ke data pegawai (guru).');
  var per = CC.str(p.periode) || CC.periodeKini(), r = CC.rekamSupervisi(NIP, per);
  if (r && ['Diajukan', 'Terverifikasi', 'Terjadwal', 'Selesai'].indexOf(r.status) >= 0) throw CC.galat('VALIDATION', 'Administrasi berstatus ' + r.status + ' dan tidak dapat diubah lagi.');
  var lama = CC.admSupervisi(r), adm = {}, galat = {};
  CC.ADM_SUPERVISI.forEach(function (x) {
    var v = CC.tautanAman((p.adm || {})[x.k]); if (v === null) { galat[x.k] = 'Tautan harus diawali https://'; return; }
    if (v) adm[x.k] = { u: v, v: lama[x.k] && lama[x.k].u === v ? lama[x.k].v || '' : '', c: lama[x.k] && lama[x.k].u === v ? lama[x.k].c || '' : '' };
  });
  if (Object.keys(galat).length) throw CC.galat('VALIDATION', 'Ada tautan dokumen yang tidak valid.', galat);
  var k = CC.kelengkapanAdm(adm), status = p.ajukan ? 'Diajukan' : 'Draft';
  if (p.ajukan && !k.lengkap) throw CC.galat('VALIDATION', 'Administrasi belum lengkap: ' + k.kurang.join(', ') + '.');
  var w = CC.wib(), row = { adm: JSON.stringify(adm), status: status, diperbarui: w.iso };
  if (r) CC.env.db.update('Supervisi', r.id, row);
  else { row = Object.assign({ id: CC.id('SPV'), NIP: NIP, periode: per, dibuat: w.iso }, row); CC.semuaKolom('Supervisi').forEach(function (c) { if (row[c] === undefined) row[c] = ''; }); CC.env.db.insert('Supervisi', [row]); }
  return { status: status, kelengkapan: k };
});

/* 1b. Pengawas/pimpinan: verifikasi tiap dokumen + nilai & catatan administrasi */
CC.tulis('supervisi.verifikasi', CC.PENILAI_KINERJA, function (ctx, p) {
  var r = CC.satu('Supervisi', p.id); if (!r) throw CC.galat('NOT_FOUND', 'Data supervisi tidak ditemukan.');
  CC.bukanDiriSendiri(ctx, r.NIP);
  if (['Diajukan', 'Perlu Revisi', 'Terverifikasi'].indexOf(r.status) < 0) throw CC.galat('VALIDATION', 'Administrasi berstatus ' + r.status + ' tidak dapat diverifikasi.');
  if (['Terverifikasi', 'Perlu Revisi'].indexOf(p.keputusan) < 0) throw CC.galat('VALIDATION', 'Keputusan tidak dikenal.');
  var adm = CC.admSupervisi(r), cek = p.cek || {};
  Object.keys(adm).forEach(function (kk) { var c = cek[kk] || {}; if (c.v !== undefined) adm[kk].v = c.v === 'ok' ? 'ok' : c.v === 'kurang' ? 'kurang' : ''; if (c.c !== undefined) adm[kk].c = CC.str(c.c).slice(0, 300); });
  var k = CC.kelengkapanAdm(adm), nilai = p.nilai_adm === '' || p.nilai_adm === undefined ? '' : CC.num(p.nilai_adm);
  if (p.keputusan === 'Terverifikasi') {
    if (!k.lengkap || k.ok < k.wajib) throw CC.galat('VALIDATION', 'Semua dokumen wajib harus ada dan dicentang "Sesuai" sebelum diverifikasi lengkap.');
    if (nilai === '' || nilai < 0 || nilai > 100) throw CC.galat('VALIDATION', 'Nilai administrasi 0–100 wajib diisi.', { nilai_adm: '0–100' });
  } else if (!CC.str(p.catatan_adm)) throw CC.galat('VALIDATION', 'Catatan wajib diisi saat mengembalikan untuk direvisi.', { catatan_adm: 'Wajib' });
  var w = CC.wib(), patch = { adm: JSON.stringify(adm), status: p.keputusan, nilai_adm: nilai, catatan_adm: CC.str(p.catatan_adm).slice(0, 1000), penilai_adm: ctx.u.nama + ' (' + CC.labelPeran(ctx.u) + ')', tgl_adm: w.tgl, diperbarui: w.iso };
  if (p.keputusan === 'Perlu Revisi' && r.status === 'Terverifikasi' && r.tanggal) throw CC.galat('VALIDATION', 'Supervisi sudah dijadwalkan; batalkan jadwal terlebih dahulu.');
  CC.env.db.update('Supervisi', r.id, patch);
  if (p.keputusan === 'Terverifikasi') CC.skpDariSupervisi(ctx, r.NIP, r.periode, CC.INDIKATOR_SKP.Guru[0], 'Administrasi pembelajaran ' + CC.labelPeriode(r.periode) + ' (diverifikasi supervisor)', k.ok + '/' + k.wajib + ' dokumen wajib sesuai', nilai, patch.catatan_adm);
  CC.audit(ctx, 'VERIFIKASI ADMINISTRASI SUPERVISI', r.id, { status: r.status }, { status: patch.status, nilai_adm: nilai });
  return patch;
});

/* 2. Jadwal & pengumuman — hanya untuk guru yang administrasinya lengkap & terverifikasi */
CC.tulis('supervisi.jadwal', CC.PENILAI_KINERJA, function (ctx, p) {
  var ids = CC.daftar(p.ids || p.id); if (!ids.length) throw CC.galat('VALIDATION', 'Pilih guru yang akan dijadwalkan.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(CC.str(p.tanggal))) throw CC.galat('VALIDATION', 'Tanggal supervisi wajib diisi.', { tanggal: 'Wajib' });
  if (!/^\d{2}:\d{2}$/.test(CC.str(p.jam))) throw CC.galat('VALIDATION', 'Jam supervisi wajib diisi.', { jam: 'Wajib' });
  if (!CC.str(p.tempat)) throw CC.galat('VALIDATION', 'Tempat supervisi wajib diisi.', { tempat: 'Wajib' });
  var sup = CC.mPegawai()[p.nip_supervisor], w = CC.wib(), hasil = [], tolak = [];
  if (p.nip_supervisor && !sup) throw CC.galat('VALIDATION', 'Supervisor tidak dikenal.', { nip_supervisor: 'Pilih supervisor' });
  ids.forEach(function (id, i) {
    var r = CC.satu('Supervisi', id), pg = r && CC.mPegawai()[r.NIP];
    if (!r || !pg) { tolak.push(id + ': tidak ditemukan'); return; }
    if (ctx.u.role !== 'SA' && ctx.u.ref && String(r.NIP) === String(ctx.u.ref)) { tolak.push(pg.nama + ': diri sendiri'); return; }
    if (['Terverifikasi', 'Terjadwal'].indexOf(r.status) < 0) { tolak.push(pg.nama + ': administrasi belum lengkap/terverifikasi (' + (r.status || 'Draft') + ')'); return; }
    var jam = CC.str(p.jam);
    if (ids.length > 1 && CC.num(p.selang) > 0) { var m = +jam.slice(0, 2) * 60 + +jam.slice(3) + i * CC.num(p.selang); jam = ('0' + Math.floor(m / 60) % 24).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
    var patch = { status: 'Terjadwal', tanggal: p.tanggal, jam: jam, tempat: CC.str(p.tempat).slice(0, 120), kelas: CC.str(ids.length > 1 ? r.kelas || p.kelas : p.kelas).slice(0, 60), mapel: CC.str(ids.length > 1 ? r.mapel || p.mapel : p.mapel).slice(0, 80),
      supervisor: sup ? sup.nama : ctx.u.nama, nip_supervisor: sup ? sup.NIP : (ctx.u.ref || ''), diumumkan: w.iso, diperbarui: w.iso };
    CC.env.db.update('Supervisi', r.id, patch); hasil.push(r.id);
    CC.notif('SUPERVISI_JADWAL', { nama: pg.nama, hp: pg.no_wa, email: pg.email }, { tanggal: CC.tglLabel(p.tanggal), jam: jam, tempat: patch.tempat, kelas: patch.kelas || '-', mapel: patch.mapel || '-', supervisor: patch.supervisor }, r.id);
  });
  if (!hasil.length) throw CC.galat('VALIDATION', 'Tidak ada guru yang dapat dijadwalkan. ' + tolak.join('; '));
  CC.audit(ctx, 'JADWAL SUPERVISI', hasil.join(','), null, { tanggal: p.tanggal, tempat: p.tempat });
  return { dijadwalkan: hasil.length, ditolak: tolak };
});
CC.tulis('supervisi.batalJadwal', CC.PENILAI_KINERJA, function (ctx, p) {
  var r = CC.satu('Supervisi', p.id); if (!r) throw CC.galat('NOT_FOUND', 'Data supervisi tidak ditemukan.');
  if (r.status !== 'Terjadwal') throw CC.galat('VALIDATION', 'Hanya supervisi Terjadwal yang dapat dibatalkan.');
  var patch = { status: 'Terverifikasi', tanggal: '', jam: '', tempat: '', diumumkan: '', diperbarui: CC.wib().iso };
  CC.env.db.update('Supervisi', r.id, patch); return patch;
});

/* 3. Penilaian observasi → nilai, predikat, SKP, SK bernomor */
CC.tulis('supervisi.nilai', CC.PENILAI_KINERJA, function (ctx, p) {
  var r = CC.satu('Supervisi', p.id); if (!r) throw CC.galat('NOT_FOUND', 'Data supervisi tidak ditemukan.');
  CC.bukanDiriSendiri(ctx, r.NIP);
  if (['Terjadwal', 'Selesai'].indexOf(r.status) < 0) throw CC.galat('VALIDATION', 'Supervisi harus dijadwalkan terlebih dahulu (status kini: ' + (r.status || 'Draft') + ').');
  var skor = {}, total = 0, galat = {};
  CC.INSTRUMEN_SUPERVISI.forEach(function (x) { var s = CC.num((p.skor || {})[x.k]); if (!(s >= 1 && s <= 4)) galat[x.k] = 'Skor 1–4'; else { skor[x.k] = s; total += s; } });
  if (Object.keys(galat).length) throw CC.galat('VALIDATION', 'Semua butir instrumen wajib diberi skor 1–4.', galat);
  var nilai = Math.round(total / (CC.INSTRUMEN_SUPERVISI.length * 4) * 10000) / 100, pred = CC.predikatSupervisi(nilai), w = CC.wib(), pg = CC.mPegawai()[r.NIP] || {};
  var patch = { status: 'Selesai', skor: JSON.stringify(skor), nilai: nilai, predikat: pred, catatan: CC.str(p.catatan).slice(0, 2000), tindak_lanjut: CC.str(p.tindak_lanjut).slice(0, 2000), tgl_obs: r.tgl_obs || r.tanggal || w.tgl, diperbarui: w.iso };
  if (!r.no_sk) {                                                    // SK diterbitkan sekali, nomor agenda surat TU
    patch.tgl_sk = w.tgl; patch.no_sk = CC.nomorSuratTU('SPV', w.tgl);
    var sr = { id: CC.id('STU'), jenis: 'supervisi', sub: '', nomor: patch.no_sk, tanggal: w.tgl, perihal: 'Surat Keterangan Telah Melaksanakan Supervisi Akademik — ' + (pg.nama || r.NIP), tujuan: pg.nama || '', NIS: '', NIP: r.NIP,
      data: JSON.stringify({ id_supervisi: r.id }), dibuat_oleh: ctx.u.nama + ' (' + CC.labelPeran(ctx.u) + ')', oleh: ctx.u.ref || ctx.u.id, dibuat: w.iso, diperbarui: w.iso };
    CC.env.db.insert('Surat_TU', [sr]);
  }
  CC.env.db.update('Supervisi', r.id, patch);
  CC.skpDariSupervisi(ctx, r.NIP, r.periode, CC.INDIKATOR_SKP.Guru[1], 'Supervisi akademik (observasi kelas ' + (r.kelas || '-') + ', ' + (r.mapel || '-') + ')', 'Predikat ' + pred, nilai, patch.catatan);
  CC.notif('SUPERVISI_SELESAI', { nama: pg.nama, hp: pg.no_wa, email: pg.email }, { nilai: String(nilai).replace('.', ','), predikat: pred, nomor: r.no_sk || patch.no_sk }, r.id);
  CC.audit(ctx, 'NILAI SUPERVISI', r.id, { status: r.status, nilai: r.nilai }, { nilai: nilai, predikat: pred });
  return Object.assign({ id: r.id, no_sk: r.no_sk || patch.no_sk }, patch);
});

/* 4. Data cetak SK (guru ybs, penilai, TU) */
CC.baca('supervisi.sk', 'SA KS WK KY PP GR TU', function (ctx, p) {
  var r = CC.satu('Supervisi', p.id);
  if (!r && p.surat) { var s = CC.satu('Surat_TU', p.surat); var d = CC.json(s && s.data, {}); r = d.id_supervisi ? CC.satu('Supervisi', d.id_supervisi) : null; }
  if (!r || r.status !== 'Selesai' || !r.no_sk) throw CC.galat('NOT_FOUND', 'SK supervisi belum terbit.');
  var u = ctx.u; if (!(CC.penilaiKinerja(u) || u.role === 'TU' || String(r.NIP) === String(u.ref))) throw CC.galat('FORBIDDEN', 'Bukan SK Anda.');
  var pg = CC.mPegawai()[r.NIP] || {}, sup = CC.mPegawai()[r.nip_supervisor] || {};
  return { id: r.id, no_sk: r.no_sk, tgl_sk: r.tgl_sk, periode: r.periode, labelPeriode: CC.labelPeriode(r.periode), nama: pg.nama || r.NIP, NIP: r.NIP, nuptk: pg.NUPTK || '', jabatan: pg.jabatan || 'Guru',
    tanggal: r.tgl_obs || r.tanggal, jam: r.jam, tempat: r.tempat, kelas: r.kelas, mapel: r.mapel, supervisor: sup.nama || r.supervisor, jabatan_supervisor: sup.jabatan || '', nilai: r.nilai, predikat: r.predikat, nilai_adm: r.nilai_adm };
});
