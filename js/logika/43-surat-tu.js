/* =====================================================================
 * SIMONIKA v1.6 — BERKAS SURAT (Tata Usaha)
 * 14 template surat: resmi & administrasi sekolah + keperluan siswa & orang tua.
 * Nomor agenda surat keluar otomatis per tahun (kecuali Surat Izin Tidak Masuk:
 * dibuat orang tua, tanpa kop & nomor). Isi surat dirakit di peramban (kop,
 * titimangsa, tanda tangan) — server hanya menyimpan isian (JSON) + nomor.
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};
CC.R_SURAT_TU = 'SA KS TU';          // melihat arsip & mencetak
CC.R_SURAT_TU_TULIS = 'SA TU';       // membuat surat (Kepala TU & staf TU)
CC.GRUP_SURAT_TU = { resmi: 'Surat Resmi & Administrasi Sekolah', siswa: 'Surat Keperluan Siswa & Orang Tua' };
CC.SURAT_TU = [
  { id: 'sk', grup: 'resmi', kode: 'SK', ikon: 'award', label: 'Surat Keputusan (SK)', ket: 'Penetapan panitia, pembagian tugas mengajar, atau aturan internal.', sub: ['Penetapan Panitia', 'Pembagian Tugas Mengajar', 'Aturan Internal'] },
  { id: 'tugas', grup: 'resmi', kode: 'ST', ikon: 'send', label: 'Surat Tugas & SPPD', ket: 'Penugasan guru/staf untuk pelatihan, lomba, atau perjalanan dinas.', sub: ['Surat Tugas', 'Surat Perintah Perjalanan Dinas (SPPD)'] },
  { id: 'undangan', grup: 'resmi', kode: 'UND', ikon: 'calendar', label: 'Surat Undangan', ket: 'Panggilan rapat guru, kegiatan OSIS, atau undangan orang tua/wali.', sub: ['Rapat Guru', 'Kegiatan OSIS', 'Undangan Orang Tua/Wali'] },
  { id: 'edaran', grup: 'resmi', kode: 'SE', ikon: 'bell', label: 'Surat Pemberitahuan & Edaran', ket: 'Informasi jadwal ujian, libur, atau kebijakan baru.', sub: ['Jadwal Ujian', 'Libur Sekolah', 'Kebijakan Baru'] },
  { id: 'permohonan', grup: 'resmi', kode: 'PMH', ikon: 'file', label: 'Surat Permohonan', ket: 'Pengajuan izin kegiatan, narasumber, atau kerja sama instansi.', sub: ['Izin Kegiatan', 'Permohonan Narasumber', 'Kerja Sama Instansi'] },
  { id: 'peminjaman', grup: 'resmi', kode: 'PMJ', ikon: 'swap', label: 'Surat Peminjaman', ket: 'Penggunaan ruang kelas, aula, proyektor, atau alat praktik.', sub: ['Ruang Kelas', 'Aula', 'Proyektor', 'Alat Praktik'] },
  { id: 'pengantar', grup: 'resmi', kode: 'PGT', ikon: 'folder', label: 'Surat Pengantar & Balasan', ket: 'Pengiriman berkas/arsip atau respons atas surat masuk.', sub: ['Surat Pengantar', 'Surat Balasan'] },
  { id: 'mandat', grup: 'resmi', kode: 'SM', ikon: 'key', label: 'Surat Mandat & Perjanjian Kerja', ket: 'Pelimpahan wewenang tertentu atau ikatan kerja tenaga kependidikan/honorer.', sub: ['Surat Mandat', 'Perjanjian Kerja'] },
  { id: 'laporan', grup: 'resmi', kode: 'LAP', ikon: 'chart', label: 'Surat Laporan & Keuangan', ket: 'Laporan kegiatan, pertanggungjawaban anggaran, atau administrasi SPP/DSP.', sub: ['Laporan Kegiatan', 'Laporan Pertanggungjawaban Anggaran', 'Administrasi SPP/DSP'] },
  { id: 'keterangan', grup: 'siswa', kode: 'SKet', ikon: 'idcard', label: 'Surat Keterangan', ket: 'Bukti siswa aktif, berkelakuan baik, atau keterangan pindah sekolah.', sub: ['Siswa Aktif', 'Berkelakuan Baik', 'Pindah Sekolah'] },
  { id: 'dispensasi', grup: 'siswa', kode: 'DISP', ikon: 'clock', label: 'Surat Dispensasi', ket: 'Izin tidak mengikuti jam pelajaran karena lomba, latihan, atau kegiatan resmi sekolah.', sub: ['Lomba', 'Latihan', 'Kegiatan Resmi Sekolah'] },
  { id: 'rekomendasi', grup: 'siswa', kode: 'REK', ikon: 'star', label: 'Surat Rekomendasi', ket: 'Pendukung pendaftaran beasiswa, olimpiade, atau kegiatan luar sekolah.', sub: ['Beasiswa', 'Olimpiade', 'Kegiatan Luar Sekolah'] },
  { id: 'pernyataan', grup: 'siswa', kode: 'PNY', ikon: 'edit', label: 'Surat Pernyataan', ket: 'Komitmen tata tertib, izin orang tua, atau administrasi tertentu.', sub: ['Komitmen Tata Tertib', 'Izin Orang Tua', 'Administrasi'], nomor: false },
  { id: 'izin', grup: 'siswa', kode: '', ikon: 'heart', label: 'Surat Izin Tidak Masuk', ket: 'Dibuat orang tua/wali saat siswa sakit atau ada keperluan keluarga (tanpa kop & nomor surat sekolah).', sub: ['Sakit', 'Keperluan Keluarga'], nomor: false, kop: false },
  /* internal: diterbitkan otomatis modul Supervisi (E-Kinerja), tidak tampil di galeri template */
  { id: 'supervisi', grup: 'resmi', kode: 'SPV', ikon: 'award', label: 'Surat Keterangan Telah Melaksanakan Supervisi', ket: 'Diterbitkan otomatis setelah supervisi akademik selesai dinilai.', sub: [], internal: true }
];
CC.defSuratTU = function (id) { return CC.SURAT_TU.filter(function (s) { return s.id === id; })[0] || null; };
/* Nomor agenda surat keluar: 001/KODE/SMA-MP/XII/2026 — berurut per tahun untuk semua jenis surat TU */
CC.nomorSuratTU = function (kode, tgl) {
  var th = String(tgl).slice(0, 4), maks = 0, inst = CC.cfg('KODE_SURAT') || 'SMA-MP';
  CC.semua('Surat_TU').forEach(function (r) { var m = String(r.nomor).match(/^(\d+)\/.*\/(\d{4})$/); if (m && m[2] === th) maks = Math.max(maks, +m[1]); });
  return ('00' + (maks + 1)).slice(-3) + '/' + kode + '/' + inst + '/' + CC.ROMAWI_BULAN[+String(tgl).slice(5, 7) - 1] + '/' + th;
};
CC.bolehKelolaSuratTU = function (ctx, r) { var u = ctx.u; return u.role === 'SA' || CC.kepalaTU(u) || (u.role === 'TU' && String(r.oleh) === String(u.ref || u.id)); };
CC.res('surat-tu', { tabel: 'Surat_TU', baca: CC.R_SURAT_TU, tulis: CC.R_SURAT_TU_TULIS, prefix: 'STU', urut: '-dibuat',
  kolom: ['id', 'jenis', 'sub', 'tanggal', 'perihal', 'tujuan', 'NIS', 'NIP', 'data'], wajib: ['jenis'],
  bolehUbah: function (ctx, r) { return r.jenis !== 'supervisi' && CC.bolehKelolaSuratTU(ctx, r); },
  bolehHapus: function (ctx, r) { return ctx.u.role === 'SA' || CC.kepalaTU(ctx.u); },
  isi: function (ctx, row, lama) {
    var jenis = lama ? lama.jenis : row.jenis, def = CC.defSuratTU(jenis);
    if (!def || def.internal) throw CC.galat('VALIDATION', 'Jenis surat tidak dikenal.', { jenis: 'Pilih template' });
    if (lama && row.jenis && row.jenis !== lama.jenis) throw CC.galat('VALIDATION', 'Jenis surat tidak dapat diubah. Buat surat baru.');
    if (row.sub !== undefined && row.sub !== '' && def.sub.indexOf(row.sub) < 0) throw CC.galat('VALIDATION', 'Keperluan surat tidak dikenal.', { sub: 'Pilih dari daftar' });
    if (row.tanggal && !/^\d{4}-\d{2}-\d{2}$/.test(String(row.tanggal))) throw CC.galat('VALIDATION', 'Tanggal surat tidak valid.', { tanggal: 'Format tanggal' });
    if (row.NIS && !CC.mSiswa()[row.NIS]) throw CC.galat('VALIDATION', 'Siswa tidak dikenal.', { NIS: 'Pilih siswa' });
    if (row.NIP && !CC.mPegawai()[row.NIP]) throw CC.galat('VALIDATION', 'Pegawai tidak dikenal.', { NIP: 'Pilih pegawai' });
    if (row.data !== undefined) {
      var d = typeof row.data === 'string' ? row.data : JSON.stringify(row.data || {});
      if (d.length > 12000) throw CC.galat('VALIDATION', 'Isian surat terlalu panjang (maks. ±12.000 karakter).');
      try { JSON.parse(d || '{}'); } catch (e) { throw CC.galat('VALIDATION', 'Isian surat tidak valid.'); }
      row.data = d;
    }
    ['perihal', 'tujuan'].forEach(function (k) { if (row[k] !== undefined) row[k] = CC.str(row[k]).slice(0, 300); });
    var w = CC.wib();
    if (!lama) {
      row.tanggal = row.tanggal || w.tgl;
      row.nomor = def.nomor === false ? '' : CC.nomorSuratTU(def.kode, row.tanggal);
      row.perihal = row.perihal || (def.label + (row.sub ? ' — ' + row.sub : ''));
      row.dibuat_oleh = ctx.u.nama + ' (' + CC.labelPeran(ctx.u) + ')'; row.oleh = ctx.u.ref || ctx.u.id; row.dibuat = w.iso;
    }
    row.diperbarui = w.iso;
  },
  perkaya: function (ctx, rows) {
    var ms = CC.mSiswa(), mp = CC.mPegawai();
    return rows.map(function (r) {
      var d = CC.defSuratTU(r.jenis) || {}, s = ms[r.NIS], g = mp[r.NIP];
      r._label = d.label || r.jenis; r._grup = CC.GRUP_SURAT_TU[d.grup] || ''; r._kode = d.kode || '';
      r._untuk = s ? s.nama + ' · ' + CC.nKelas(s.kelas) : g ? g.nama : (r.tujuan || '');
      r._ubah = CC.RES['surat-tu'].bolehUbah(ctx, r); r._hapus = CC.RES['surat-tu'].bolehHapus(ctx, r);
      return r;
    });
  } });
/* katalog untuk galeri + data pengisi otomatis (identitas siswa/pegawai, pejabat penanda tangan) */
CC.baca('surat.katalog', CC.R_SURAT_TU, function (ctx) {
  var th = CC.wib().tgl.slice(0, 4), n = {}, tahun = 0;
  CC.semua('Surat_TU').forEach(function (r) { n[r.jenis] = (n[r.jenis] || 0) + 1; if (String(r.tanggal).slice(0, 4) === th) tahun++; });
  return { grup: CC.GRUP_SURAT_TU, jenis: CC.SURAT_TU.filter(function (s) { return !s.internal; }).map(function (s) { return Object.assign({ jumlah: n[s.id] || 0 }, s); }),
    tahunIni: tahun, berikut: CC.nomorSuratTU('…', CC.wib().tgl), kepalaTU: (CC.semua('Users').filter(function (u) { return CC.daftar(u.role).indexOf('TU') >= 0 && CC.daftar(u.sub_role).indexOf('KTU') >= 0 && (u.status || 'aktif') === 'aktif'; }).map(function (u) { var p = CC.mPegawai()[u.ref_id] || {}; return { nama: p.nama || u.nama, nip: p.NIP || '' }; })[0] || null),
    bolehTulis: CC.punya(ctx.u, CC.R_SURAT_TU_TULIS), kelola: ctx.u.role === 'SA' || CC.kepalaTU(ctx.u) };
});
