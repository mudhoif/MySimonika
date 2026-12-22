/* =====================================================================
 * SIMONIKA v1.6 — JENIS PEMBAYARAN · PEMBAYARAN MANDIRI · KONFIRMASI
 * - Jenis Pembayaran (seragam, atribut, buku, kegiatan…): dikelola Kepala TU
 *   (& Super Admin) — tambah, ubah, hapus/nonaktifkan.
 * - Pembayaran Mandiri: siswa/orang tua (atau TU di loket kasir) memilih item
 *   dari katalog + tagihan infak → 1 transaksi. Tunai di loket = kwitansi
 *   bernomor seri langsung terbit; transfer bank = masuk Konfirmasi.
 * - Konfirmasi: TU/Bendahara melihat bukti transfer, menerima/menolak dengan
 *   respon; kwitansi langsung muncul & dapat dikirim ke WA ybs.
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};
CC.KATEGORI_BAYAR = ['Infak & SPP', 'Seragam', 'Atribut Sekolah', 'Buku & LKS', 'Kegiatan', 'Administrasi', 'Lainnya'];
CC.bolehKelolaJenis = function (u) { return u.role === 'SA' || CC.kepalaTU(u); };
CC.daftarVarian = function (v) { return String(v || '').split(/\s*[,;]\s*/).map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 20); };
CC.res('jenis-bayar', { tabel: 'Jenis_Pembayaran', baca: 'SA TU KS KY OT SW', tulis: 'SA TU', prefix: 'JBY', urut: 'urut',
  kolom: ['id', 'nama', 'kategori', 'sifat', 'nominal', 'satuan', 'varian', 'aktif', 'urut', 'keterangan'], wajib: ['nama', 'kategori', 'nominal'],
  lingkup: function (ctx, rows) { return CC.punya(ctx.u, 'SA TU KS KY') ? rows : rows.filter(function (r) { return CC.ya(r.aktif || 'YA'); }); },
  bolehUbah: function (ctx) { return CC.bolehKelolaJenis(ctx.u); },
  bolehHapus: function (ctx, r) {
    if (!CC.bolehKelolaJenis(ctx.u)) return false;
    var n = CC.semua('Tagihan').filter(function (t) { return t.id_jenis === r.id; }).length;
    if (n) throw CC.galat('VALIDATION', '"' + r.nama + '" sudah dipakai pada ' + n + ' transaksi sehingga tidak dapat dihapus. Ubah statusnya menjadi Nonaktif agar tidak tampil lagi.');
    return true;
  },
  isi: function (ctx, row, lama) {
    if (!CC.bolehKelolaJenis(ctx.u)) throw CC.galat('FORBIDDEN', 'Jenis pembayaran hanya dapat ditambah, diubah & dihapus oleh Kepala Tata Usaha atau Super Admin.');
    if (row.kategori !== undefined && CC.KATEGORI_BAYAR.indexOf(row.kategori) < 0) throw CC.galat('VALIDATION', 'Kategori tidak dikenal.', { kategori: 'Pilih kategori' });
    if (row.nominal !== undefined) { var n = CC.num(row.nominal); if (!(n >= 0) || n > 100000000) throw CC.galat('VALIDATION', 'Nominal tidak valid.', { nominal: 'Rp 0 – 100 juta' }); row.nominal = n; }
    if (row.sifat !== undefined && ['Pembelian', 'Iuran'].indexOf(row.sifat) < 0) row.sifat = 'Pembelian';
    if (row.varian !== undefined) row.varian = CC.daftarVarian(row.varian).join(', ');
    if (row.aktif !== undefined) row.aktif = CC.ya(row.aktif) || row.aktif === '' ? 'YA' : 'TIDAK';
    if (row.nama !== undefined) row.nama = CC.str(row.nama).slice(0, 80);
    if (row.satuan !== undefined) row.satuan = CC.str(row.satuan).slice(0, 20);
    if (!lama) { row.oleh = ctx.u.nama; row.dibuat = CC.wib().iso; row.aktif = row.aktif || 'YA'; row.sifat = row.sifat || 'Pembelian'; row.satuan = row.satuan || 'pcs'; if (row.urut === undefined || row.urut === '') row.urut = CC.semua('Jenis_Pembayaran').length + 1; }
  },
  perkaya: function (ctx, rows) {
    var pakai = {}; CC.semua('Tagihan').forEach(function (t) { if (t.id_jenis) { var a = pakai[t.id_jenis] = pakai[t.id_jenis] || { n: 0, lunas: 0, rp: 0 }; a.n += CC.num(t.qty) || 1; if (t.status === 'Lunas') { a.lunas += CC.num(t.qty) || 1; a.rp += CC.num(t.jumlah); } } });
    var kelola = CC.bolehKelolaJenis(ctx.u);
    return rows.map(function (r) { var a = pakai[r.id] || { n: 0, lunas: 0, rp: 0 }; r._terjual = a.lunas; r._dipesan = a.n; r._rp = a.rp; r._kelola = kelola; return r; });
  } });

/* Pembayaran mandiri: katalog item + tagihan infak dalam satu transaksi */
CC.tulis('infak.beli', 'SA TU OT SW', function (ctx, p) {
  var u = ctx.u, kelola = CC.punya(u, CC.R_INFAK_KELOLA), w = CC.wib(), nis = CC.str(p.NIS);
  if (!kelola) { var boleh = CC.nisSubjek(u) || []; if (!nis) nis = boleh[0]; if (boleh.indexOf(nis) < 0) throw CC.galat('FORBIDDEN', 'Siswa bukan anak Anda.'); }
  var s = CC.mSiswa()[nis]; if (!s) throw CC.galat('VALIDATION', 'Pilih siswa.', { NIS: 'Wajib' });
  var item = [].concat(p.item || []).filter(function (x) { return x && x.id_jenis && CC.num(x.qty) > 0; }), ids = [].concat(p.ids || []).filter(Boolean);
  if (!item.length && !ids.length) throw CC.galat('VALIDATION', 'Pilih minimal satu item atau tagihan yang dibayar.');
  if (item.length > 30) throw CC.galat('VALIDATION', 'Maksimal 30 item per transaksi.');
  var metode = CC.str(p.metode) || (kelola ? 'Tunai' : 'Transfer');
  if (['Tunai', 'Transfer', 'QRIS', 'Bayar di TU'].indexOf(metode) < 0) throw CC.galat('VALIDATION', 'Metode pembayaran tidak dikenal.', { metode: 'Pilih metode' });
  if (!kelola && metode === 'Tunai') metode = 'Bayar di TU';
  var baru = item.map(function (x) {
    var j = CC.satu('Jenis_Pembayaran', x.id_jenis); if (!j || !CC.ya(j.aktif || 'YA')) throw CC.galat('VALIDATION', 'Item pembayaran tidak tersedia lagi. Muat ulang halaman.');
    var qty = Math.max(1, Math.min(99, Math.floor(CC.num(x.qty)))), varian = CC.str(x.varian), opsi = CC.daftarVarian(j.varian);
    if (opsi.length && opsi.indexOf(varian) < 0) throw CC.galat('VALIDATION', 'Pilih ukuran/varian untuk ' + j.nama + '.');
    if (j.sifat === 'Iuran') qty = 1;
    var asal = CC.num(j.nominal) * qty, kode = 'BL-' + w.tgl.slice(0, 4) + '-' + ('00000' + CC.env.seq('BELI_' + w.tgl.slice(0, 4))).slice(-6);
    return { id: CC.id('TGH'), NIS: nis, jenis: 'Sekali', periode: '', kode_tagihan: kode, nama_tagihan: j.nama + (varian ? ' (' + varian + ')' : '') + (qty > 1 ? ' × ' + qty + ' ' + (j.satuan || '') : ''),
      jumlah_asal: asal, potongan: 0, jumlah: asal, alasan_potongan: '', status: asal ? 'Belum Bayar' : 'Gratis', tanggal_terbit: w.tgl, jatuh_tempo: CC.tambahHari ? CC.tambahHari(w.tgl, 7) : w.tgl, tanggal_lunas: '',
      diterbitkan_oleh: u.nama + ' · Pembayaran Mandiri', keterangan: j.kategori + (CC.str(p.catatan) ? ' · ' + CC.str(p.catatan).slice(0, 200) : ''), id_jenis: j.id, qty: qty };
  });
  if (baru.length) CC.env.db.insert('Tagihan', baru);
  var bayarIds = baru.filter(function (t) { return t.jumlah > 0; }).map(function (t) { return t.id; }).concat(ids);
  if (metode === 'Bayar di TU') {
    if (!baru.length) throw CC.galat('VALIDATION', 'Tagihan infak dibayar tunai langsung di loket Tata Usaha.');
    CC.audit(ctx, 'PESAN PEMBELIAN', nis, null, { item: baru.length });
    return { pesanan: baru.map(function (t) { return t.id; }), total: baru.reduce(function (a, t) { return a + t.jumlah; }, 0), pesan: 'Pesanan tercatat (' + baru.length + ' item). Silakan bayar tunai di loket Tata Usaha; kwitansi bernomor seri terbit saat pembayaran diterima.' };
  }
  if (!bayarIds.length) return { pesan: 'Item gratis tercatat.', pesanan: baru.map(function (t) { return t.id; }) };
  var h = CC.bayarTagihan(ctx, { ids: bayarIds, jumlah: p.jumlah, metode: metode, no_referensi: p.no_referensi, _berkas: p._berkas, tanggal_bayar: p.tanggal_bayar, catatan: p.catatan, pembayar: p.pembayar || (kelola ? s.nama_ortu || '' : ''), langsungVerifikasi: kelola });
  h.item = baru.length; return h;
});

/* Konfirmasi: bukti transfer menunggu + riwayat respon (untuk kirim ulang kwitansi ke WA) */
CC.ringkasGrup = function (bayar) {
  var g = {}, ms = CC.mSiswa();
  bayar.forEach(function (b) {
    var s = ms[b.NIS] || {}, t = CC.satu('Tagihan', b.id_tagihan) || {};
    var x = g[b.grup_bayar] = g[b.grup_bayar] || { grup: b.grup_bayar, NIS: b.NIS, nama: s.nama || b.NIS, kelas: CC.nKelas(s.kelas), ortu: s.nama_ortu || '', hp: s.no_wa_ortu || s.no_wa || '', tanggal: b.tanggal_bayar, metode: b.metode, no_referensi: b.no_referensi,
      bukti_id: b.bukti_id, pembayar: b.pembayar, status: b.status, catatan: b.catatan, no_kwitansi: b.no_kwitansi, oleh: b.diverifikasi_oleh, pada: b.diverifikasi_pada, item: [], tagihan: 0, dibayar: 0 };
    x.item.push(t.nama_tagihan || b.id_tagihan); x.tagihan += CC.num(t.jumlah); x.dibayar += CC.num(b.jumlah) + CC.num(b.lebih);
  });
  return Object.keys(g).map(function (k) { var x = g[k]; if (x.no_kwitansi) x.kode = x.no_kwitansi + '.' + CC.tandaKwitansi(x.no_kwitansi); return x; });
};
CC.baca('infak.konfirmasi', CC.R_INFAK_LIHAT, function (ctx, p) {
  var semua = CC.semua('Pembayaran'), tunggu = semua.filter(function (b) { return b.status === 'Menunggu'; });
  var proses = semua.filter(function (b) { return b.status !== 'Menunggu' && b.metode !== 'Tunai'; });
  var riw = CC.ringkasGrup(proses).sort(function (a, b) { return String(a.pada) < String(b.pada) ? 1 : -1; }).slice(0, CC.num(p.batas) || 40);
  return { menunggu: CC.ringkasGrup(tunggu).sort(function (a, b) { return a.tanggal < b.tanggal ? -1 : 1; }), riwayat: riw, rekening: CC.cfg('INFAK_REKENING') };
});
/* Cek nomor seri kwitansi (petugas: cukup nomor seri; publik/ortu: pakai kode QR lewat kwitansi.verifikasi) */
CC.baca('kwitansi.cek', CC.R_INFAK_LIHAT, function (ctx, p) {
  var raw = CC.str(p.nomor).replace(/\s+/g, '').replace(/^.*[?&]kw=/i, ''), m = raw.match(/^(KW-\d{4}-\d{6})(?:\.([\w-]{10}))?$/i);
  if (!m) throw CC.galat('VALIDATION', 'Format nomor seri: KW-2026-000123', { nomor: 'Format KW-TTTT-NNNNNN' });
  var kw = m[1].toUpperCase(), b = CC.semua('Pembayaran').filter(function (x) { return x.no_kwitansi === kw; });
  if (!b.length) return { valid: false, no_kwitansi: kw };
  var g = CC.ringkasGrup(b)[0];
  return Object.assign({ valid: true, cocokKode: m[2] ? CC.samaAman(CC.tandaKwitansi(kw), m[2]) : null }, g);
});
