/* =====================================================================
 * SIMONIKA — TUGAS KELAS BELAJAR (LMS)
 * Guru memberi tugas (saat mengajar atau titip kelas ketika berhalangan
 * hadir lewat Ajuan Ketidakhadiran), siswa mengumpulkan sebelum batas waktu,
 * guru menilai, nilai tersinkron ke Asesmen_Nilai (Asesmen → Penilaian).
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};
CC.JENIS_TUGAS = ['Formatif', 'Sumatif', 'Praktik', 'Proyek'];
CC.R_TUGAS = 'SA KS WK KY PP GR SW OT';

/* 'yyyy-MM-ddTHH:mm' | 'yyyy-MM-dd HH:mm' | 'yyyy-MM-dd' → 'yyyy-MM-dd HH:mm' (tanggal saja = pukul 23:59) */
CC.waktuTugas = function (s) {
  var m = String(s || '').trim().replace('T', ' ').match(/^(\d{4}-\d{2}-\d{2})(?:\s+(\d{1,2}):(\d{2}))?/);
  return m ? m[1] + ' ' + (m[2] ? ('0' + m[2]).slice(-2) + ':' + m[3] : '23:59') : '';
};
CC.sekarangTugas = function () { var w = CC.wib(); return w.tgl + ' ' + w.jam; };
CC.tugasMilik = function (ctx, t) { return ctx.u.role === 'SA' || String(t.NIP) === String(ctx.u.ref); };
CC.tugasTerlihat = function (ctx, t) {
  var u = ctx.u;
  if (CC.EKSEKUTIF.indexOf(u.role) >= 0) return true;
  if (u.role === 'GR') return CC.tugasMilik(ctx, t) || CC.mengajar(u, t.id_kelas) || CC.kelasWali(u).indexOf(t.id_kelas) >= 0;
  if (t.status !== 'Terbit' || (t.mulai && t.mulai > CC.sekarangTugas())) return false;
  if (u.role === 'SW') return (CC.mSiswa()[u.ref] || {}).kelas === t.id_kelas;
  if (u.role === 'OT') return CC.anakOrtu(u).some(function (n) { return (CC.mSiswa()[n] || {}).kelas === t.id_kelas; });
  return false;
};
CC.statusJawaban = function (t, j, now) {
  if (j && j.status === 'Dinilai') return 'Dinilai';
  if (j && j.status === 'Dikembalikan') return 'Revisi';
  if (j && j.dikumpul) return 'Dikumpulkan';
  return String(t.tenggat) < (now || CC.sekarangTugas()) ? 'Terlewat' : 'Belum';
};
CC.ringkasTugas = function (t, now) {
  var kb = t.id_kelas_belajar ? CC.satu('Kelas_Belajar', t.id_kelas_belajar) : null;
  return { id: t.id, judul: t.judul, instruksi: t.instruksi, id_kelas: t.id_kelas, kelas: CC.nKelas(t.id_kelas), id_mapel: t.id_mapel, mapel: CC.nMapel(t.id_mapel), NIP: t.NIP, guru: CC.nPegawai(t.NIP),
    id_kelas_belajar: t.id_kelas_belajar, kb: kb ? kb.judul : '', mulai: t.mulai, tenggat: t.tenggat, boleh_terlambat: t.boleh_terlambat, jenis: t.jenis, sumber: t.sumber || 'Hadir', id_izin: t.id_izin,
    status: t.status, lampiran_url: t.lampiran_url, lampiran_id: t.lampiran_id, lampiran_nama: t.lampiran_nama, id_asesmen: t.id_asesmen, dibuat: t.dibuat, lewat: String(t.tenggat) < now, sekarang: now };
};
CC.kbUntukTugas = function (idKelas, idMapel, nip) {
  return CC.semua('Kelas_Belajar').filter(function (k) { return k.id_kelas === idKelas && k.id_mapel === idMapel && (!nip || String(k.NIP_pengampu) === String(nip)); })[0] || null;
};
CC.cocokKB = function (t, kb) { return t.id_kelas_belajar === kb.id || (!t.id_kelas_belajar && t.id_kelas === kb.id_kelas && t.id_mapel === kb.id_mapel); };
CC.pengampu = function (idKelas, idMapel) {
  var ta = CC.cfg('TA_AKTIF'), p = CC.semua('Penugasan_Mengajar').filter(function (x) { return x.id_kelas === idKelas && x.id_mapel === idMapel && (!x.tahun_ajaran || x.tahun_ajaran === ta); })[0];
  return p ? String(p.NIP) : '';
};

CC.baca('tugas.list', CC.R_TUGAS, function (ctx, p) {
  var u = ctx.u, now = CC.sekarangTugas(), per = {}, ms = CC.mSiswa();
  CC.semua('Jawaban_Tugas').forEach(function (j) { (per[j.id_tugas] = per[j.id_tugas] || []).push(j); });
  var kb = p.id_kelas_belajar ? CC.satu('Kelas_Belajar', p.id_kelas_belajar) : null;
  if (p.id_kelas_belajar && (!kb || !CC.kbTerlihat(ctx, kb))) return [];
  var nisL = u.role === 'SW' ? [u.ref] : u.role === 'OT' ? CC.anakOrtu(u) : null;
  var rows = CC.semua('Tugas_KB').filter(function (t) { return CC.tugasTerlihat(ctx, t) && (!kb || CC.cocokKB(t, kb)) && (!p.id_kelas || t.id_kelas === p.id_kelas); });
  return rows.map(function (t) {
    var o = CC.ringkasTugas(t, now), js = per[t.id] || [];
    o.milik = CC.tugasMilik(ctx, t);
    if (nisL) {
      o.siswa = nisL.filter(function (n) { return (ms[n] || {}).kelas === t.id_kelas; }).map(function (n) {
        var j = js.filter(function (x) { return String(x.NIS) === n; })[0];
        return { NIS: n, nama: CC.nSiswa(n), status: CC.statusJawaban(t, j, now), nilai: j && j.status === 'Dinilai' ? CC.num(j.nilai) : '', komentar: j && j.status !== 'Dikumpulkan' ? j.komentar : '', terlambat: !!(j && CC.ya(j.terlambat)), dikumpul: j ? j.dikumpul : '' };
      });
    } else {
      o.total = CC.rosterKelas(t.id_kelas).length; o.kumpul = js.filter(function (j) { return j.dikumpul; }).length;
      o.dinilai = js.filter(function (j) { return j.status === 'Dinilai'; }).length; o.terlambat = js.filter(function (j) { return CC.ya(j.terlambat); }).length;
    }
    return o;
  }).sort(function (a, b) { return a.tenggat < b.tenggat ? 1 : -1; });
});

CC.baca('tugas.detail', CC.R_TUGAS, function (ctx, p) {
  var t = CC.satu('Tugas_KB', p.id); if (!t || !CC.tugasTerlihat(ctx, t)) throw CC.galat('NOT_FOUND', 'Tugas tidak ditemukan atau belum dibuka.');
  var u = ctx.u, now = CC.sekarangTugas(), o = CC.ringkasTugas(t, now), js = CC.semua('Jawaban_Tugas').filter(function (j) { return j.id_tugas === t.id; });
  var baris = function (s, j) {
    return { NIS: s.NIS, nama: s.nama, foto: s.foto_id, status: CC.statusJawaban(t, j, now), jawaban: j ? j.jawaban : '', tautan: j ? j.tautan : '', berkas_id: j ? j.berkas_id : '', nama_berkas: j ? j.nama_berkas : '',
      dikumpul: j ? j.dikumpul : '', terlambat: !!(j && CC.ya(j.terlambat)), nilai: j && j.nilai !== '' && j.nilai != null ? CC.num(j.nilai) : '', komentar: j ? j.komentar : '', dinilai_oleh: j ? j.dinilai_oleh : '' };
  };
  o.milik = CC.tugasMilik(ctx, t);
  var cari = function (n) { return js.filter(function (j) { return String(j.NIS) === String(n); })[0]; };
  if (u.role === 'SW' || u.role === 'OT') {
    var nisL = u.role === 'SW' ? [u.ref] : CC.anakOrtu(u);
    o.saya = nisL.map(function (n) { return CC.mSiswa()[n]; }).filter(function (s) { return s && s.kelas === t.id_kelas; }).map(function (s) {
      var b = baris(s, cari(s.NIS)); if (b.status === 'Dikumpulkan' || b.status === 'Belum' || b.status === 'Terlewat') b.nilai = ''; return b;   // nilai tampil setelah dinilai
    });
    o.bisaKumpul = u.role === 'SW' && o.saya.length > 0 && o.saya[0].status !== 'Dinilai' && (!o.lewat || CC.ya(t.boleh_terlambat) || o.saya[0].status === 'Revisi');
  } else o.roster = CC.rosterKelas(t.id_kelas).map(function (s) { return baris(s, cari(s.NIS)); });
  return o;
});

CC.tulis('tugas.simpan', 'SA GR', function (ctx, p) {
  var lama = p.id ? CC.satu('Tugas_KB', p.id) : null;
  if (p.id && (!lama || !CC.tugasMilik(ctx, lama))) throw CC.galat('FORBIDDEN', 'Bukan tugas Anda.');
  var kb = null, idKelas = p.id_kelas || (lama || {}).id_kelas, idMapel = p.id_mapel || (lama || {}).id_mapel;
  if (p.id_kelas_belajar) { kb = CC.kbMilik(ctx, p.id_kelas_belajar); idKelas = kb.id_kelas; idMapel = kb.id_mapel; }
  if (!idKelas || !idMapel) throw CC.galat('VALIDATION', 'Pilih kelas & mapel.', { pen: 'Wajib' });
  if (ctx.u.role === 'GR' && !CC.mengajar(ctx.u, idKelas, idMapel)) throw CC.galat('FORBIDDEN', 'Anda tidak mengajar mapel ini di kelas tersebut.');
  var judul = CC.str(p.judul); if (!judul) throw CC.galat('VALIDATION', 'Judul tugas wajib diisi.', { judul: 'Wajib' });
  var tenggat = CC.waktuTugas(p.tenggat); if (!tenggat) throw CC.galat('VALIDATION', 'Tentukan batas waktu pengumpulan.', { tenggat: 'Wajib' });
  var mulai = CC.waktuTugas(p.mulai) || (lama && lama.mulai) || CC.sekarangTugas();
  if (tenggat <= mulai) throw CC.galat('VALIDATION', 'Batas waktu harus setelah waktu mulai.', { tenggat: 'Setelah waktu mulai' });
  var url = CC.str(p.lampiran_url); if (url && !(url = CC.urlAman(url))) throw CC.galat('VALIDATION', 'Tautan harus diawali https://', { lampiran_url: 'Tempel tautan lengkap' });
  var nip = lama ? lama.NIP : ctx.u.role === 'GR' ? ctx.u.ref : (kb ? kb.NIP_pengampu : CC.pengampu(idKelas, idMapel)) || ctx.u.ref;
  if (!kb) kb = CC.kbUntukTugas(idKelas, idMapel, nip);
  var data = { id_kelas_belajar: kb ? kb.id : '', id_kelas: idKelas, id_mapel: idMapel, judul: judul.slice(0, 150), instruksi: CC.str(p.instruksi).slice(0, 5000), lampiran_url: url, mulai: mulai, tenggat: tenggat,
    boleh_terlambat: CC.ya(p.boleh_terlambat) ? 'Y' : 'N', jenis: CC.JENIS_TUGAS.indexOf(p.jenis) >= 0 ? p.jenis : 'Formatif', status: p.status === 'Draf' ? 'Draf' : 'Terbit' };
  if (p.lampiran && p.lampiran.data) { data.lampiran_id = CC.simpanBerkas(p.lampiran, CC.kbFolder({ id_kelas: idKelas, id_mapel: idMapel }, 'Tugas'), ctx); data.lampiran_nama = CC.str(p.lampiran.nama).slice(0, 150); }
  else if (CC.ya(p.hapus_lampiran)) { data.lampiran_id = ''; data.lampiran_nama = ''; }
  if (lama) {
    if ((lama.id_kelas !== idKelas || lama.id_mapel !== idMapel) && CC.semua('Jawaban_Tugas').some(function (j) { return j.id_tugas === lama.id; })) throw CC.galat('VALIDATION', 'Kelas/mapel tidak bisa diganti karena sudah ada jawaban siswa.', { pen: 'Sudah ada jawaban' });
    CC.env.db.update('Tugas_KB', lama.id, data);
    var baru = Object.assign({}, lama, data), ida = lama.id_asesmen ? CC.sinkronNilaiTugas(baru) : '';
    if (lama.id_asesmen && ida !== lama.id_asesmen) CC.env.db.update('Tugas_KB', lama.id, { id_asesmen: ida });
    CC.audit(ctx, 'UBAH TUGAS', lama.id); return baru;
  }
  var row = Object.assign({ id: CC.id('TGS'), NIP: nip, lampiran_id: '', lampiran_nama: '', sumber: p.sumber === 'Titip' ? 'Titip' : 'Hadir', id_izin: CC.str(p.id_izin), id_asesmen: '', dibuat: CC.wib().iso }, data);
  CC.env.db.insert('Tugas_KB', [row]); CC.audit(ctx, 'BUAT TUGAS', row.judul, null, { kelas: CC.nKelas(idKelas), tenggat: tenggat });
  return row;
});

CC.tulis('tugas.hapus', 'SA GR', function (ctx, p) {
  var t = CC.satu('Tugas_KB', p.id); if (!t || !CC.tugasMilik(ctx, t)) throw CC.galat('FORBIDDEN', 'Bukan tugas Anda.');
  var ids = CC.semua('Jawaban_Tugas').filter(function (j) { return j.id_tugas === t.id; }).map(function (j) { return j.id; }), n = ids.length;
  ids.forEach(function (id) { CC.env.db.hapus('Jawaban_Tugas', id); });
  if (t.id_asesmen && CC.satu('Asesmen_Nilai', t.id_asesmen)) CC.env.db.hapus('Asesmen_Nilai', t.id_asesmen);
  CC.env.db.hapus('Tugas_KB', t.id); CC.audit(ctx, 'HAPUS TUGAS', t.judul, null, { jawaban: n });
  return { id: t.id, jawaban: n };
});

CC.tulis('tugas.kumpul', 'SW', function (ctx, p) {
  var t = CC.satu('Tugas_KB', p.id); if (!t || !CC.tugasTerlihat(ctx, t)) throw CC.galat('NOT_FOUND', 'Tugas tidak ditemukan atau belum dibuka.');
  var now = CC.sekarangTugas(), id = t.id + '|' + ctx.u.ref, lama = CC.satu('Jawaban_Tugas', id), telat = now > String(t.tenggat);
  if (lama && lama.status === 'Dinilai') throw CC.galat('VALIDATION', 'Tugas sudah dinilai guru, jawaban tidak bisa diubah lagi.');
  if (telat && !CC.ya(t.boleh_terlambat) && !(lama && lama.status === 'Dikembalikan')) throw CC.galat('VALIDATION', 'Batas waktu pengumpulan (' + CC.tglLabel(String(t.tenggat).slice(0, 10)) + ' pukul ' + String(t.tenggat).slice(11) + ' WIB) sudah lewat.');
  var url = CC.str(p.tautan); if (url && !(url = CC.urlAman(url))) throw CC.galat('VALIDATION', 'Tautan harus diawali https://', { tautan: 'Tempel tautan lengkap' });
  var data = { jawaban: CC.str(p.jawaban).slice(0, 20000), tautan: url, dikumpul: CC.wib().iso, terlambat: telat ? 'Y' : 'N', status: 'Dikumpulkan' };
  if (p.berkas && p.berkas.data) { data.berkas_id = CC.simpanBerkas(p.berkas, 'TUGAS_SISWA/' + t.id, ctx); data.nama_berkas = CC.str(p.berkas.nama).slice(0, 150); }
  if (!data.jawaban && !url && !data.berkas_id && !(lama && lama.berkas_id)) throw CC.galat('VALIDATION', 'Isi jawaban, tempel tautan, atau unggah berkas tugas.', { jawaban: 'Isi salah satu' });
  if (lama) CC.env.db.update('Jawaban_Tugas', id, data);
  else CC.env.db.insert('Jawaban_Tugas', [Object.assign({ id: id, id_tugas: t.id, NIS: ctx.u.ref, berkas_id: '', nama_berkas: '', nilai: '', komentar: '', dinilai_oleh: '', dinilai_pada: '' }, data)]);
  return { status: 'Dikumpulkan', terlambat: telat, pesan: telat ? 'Tugas terkirim (terlambat).' : 'Alhamdulillah, tugas terkirim ke guru.' };
});

/* nilai banyak siswa sekaligus: { id, nilai: { NIS: { nilai, komentar, kembalikan } } } */
CC.tulis('tugas.nilai', 'SA GR', function (ctx, p) {
  var t = CC.satu('Tugas_KB', p.id); if (!t || !CC.tugasMilik(ctx, t)) throw CC.galat('FORBIDDEN', 'Bukan tugas Anda.');
  var w = CC.wib(), salah = {}, n = 0, ms = CC.mSiswa(), masuk = p.nilai || {};
  Object.keys(masuk).slice(0, 80).forEach(function (nis) {
    var s = ms[nis]; if (!s || s.kelas !== t.id_kelas) return;
    var v = masuk[nis].nilai; if (v !== '' && v != null && (CC.num(v) < 0 || CC.num(v) > 100 || isNaN(Number(v)))) salah[nis] = '0–100';
  });
  if (Object.keys(salah).length) throw CC.galat('VALIDATION', 'Nilai harus di antara 0 dan 100.', salah);
  Object.keys(masuk).slice(0, 80).forEach(function (nis) {
    var s = ms[nis]; if (!s || s.kelas !== t.id_kelas) return;
    var x = masuk[nis] || {}, id = t.id + '|' + nis, j = CC.satu('Jawaban_Tugas', id), kom = CC.str(x.komentar).slice(0, 1000), data;
    if (CC.ya(x.kembalikan)) { if (!j || !j.dikumpul) return; data = { status: 'Dikembalikan', nilai: '', komentar: kom, dinilai_oleh: ctx.u.nama, dinilai_pada: w.iso }; }
    else if (x.nilai === '' || x.nilai == null) { if (!j) return; data = { komentar: kom }; if (j.status === 'Dinilai') { data.nilai = ''; data.status = j.dikumpul ? 'Dikumpulkan' : ''; } }
    else data = { nilai: CC.num(x.nilai), komentar: kom, dinilai_oleh: ctx.u.nama, dinilai_pada: w.iso, status: 'Dinilai' };
    if (j) CC.env.db.update('Jawaban_Tugas', id, data);
    else CC.env.db.insert('Jawaban_Tugas', [Object.assign({ id: id, id_tugas: t.id, NIS: nis, jawaban: '', tautan: '', berkas_id: '', nama_berkas: '', dikumpul: '', terlambat: 'N', nilai: '', komentar: '', dinilai_oleh: '', dinilai_pada: '', status: '' }, data)]);
    n++;
  });
  var ida = CC.sinkronNilaiTugas(t); if (ida !== t.id_asesmen) CC.env.db.update('Tugas_KB', t.id, { id_asesmen: ida });
  CC.audit(ctx, 'NILAI TUGAS', t.judul, null, { jumlah: n });
  return { jumlah: n, id_asesmen: ida, pesan: n + ' nilai tugas tersimpan' + (ida ? ' & tersinkron ke Asesmen → Penilaian.' : '.') };
});

/* 1 tugas = 1 baris Asesmen_Nilai (jenis mengikuti tugas, judul "Tugas · …"); tanpa nilai → baris dihapus */
CC.sinkronNilaiTugas = function (t) {
  var n = {}, nil = [], hari = CC.wib().tgl, tgl = String(t.tenggat).slice(0, 10);
  if (!tgl || tgl > hari) tgl = hari;
  CC.semua('Jawaban_Tugas').forEach(function (j) { if (j.id_tugas === t.id && j.status === 'Dinilai' && j.nilai !== '' && j.nilai != null) { n[j.NIS] = CC.num(j.nilai); nil.push(CC.num(j.nilai)); } });
  var ada = t.id_asesmen && CC.satu('Asesmen_Nilai', t.id_asesmen);
  if (!nil.length) { if (ada) CC.env.db.hapus('Asesmen_Nilai', t.id_asesmen); return ''; }
  var data = { id_kelas: t.id_kelas, id_mapel: t.id_mapel, jenis: t.jenis || 'Formatif', judul: 'Tugas · ' + t.judul, tanggal: tgl, NIP: t.NIP, nilai: JSON.stringify(n), rata: CC.rata(nil), keterangan: 'Otomatis dari Tugas Kelas Belajar ' + t.id };
  if (ada) { CC.env.db.update('Asesmen_Nilai', t.id_asesmen, data); return t.id_asesmen; }
  var id = CC.id('NIL'); CC.env.db.insert('Asesmen_Nilai', [Object.assign({ id: id }, data)]); return id;
};

/* dipanggil absen.izin: tugas titip kelas → Kelas Belajar (sumber "Titip") */
CC.buatTugasTitip = function (ctx, p, idIzin, lampiranId, tglAkhir) {
  var daftar = [].concat(p.tugas_kb || []).slice(0, 12), hasil = [];
  if (!daftar.length) return hasil;
  var u = ctx.u, judul = CC.str(p.tugas_judul) || 'Tugas pengganti (guru berhalangan hadir)', tenggat = CC.waktuTugas(p.tugas_tenggat) || (tglAkhir + ' 23:59'), mulai = CC.sekarangTugas();
  if (tenggat <= mulai) throw CC.galat('VALIDATION', 'Batas waktu tugas harus setelah sekarang.', { tugas_tenggat: 'Periksa tanggal & jam' });
  daftar.forEach(function (x) {
    var k = String(x).split('|'), idKelas = k[0], idMapel = k[1];
    if (!CC.mengajar(u, idKelas, idMapel)) throw CC.galat('FORBIDDEN', 'Anda tidak mengajar ' + CC.nMapel(idMapel) + ' di kelas ' + CC.nKelas(idKelas) + '.');
    var nip = u.role === 'GR' ? u.ref : CC.pengampu(idKelas, idMapel) || u.ref, kb = CC.kbUntukTugas(idKelas, idMapel, nip);
    var row = { id: CC.id('TGS'), id_kelas_belajar: kb ? kb.id : '', id_kelas: idKelas, id_mapel: idMapel, NIP: nip, judul: judul.slice(0, 150),
      instruksi: (CC.str(p.tugas_instruksi) || 'Kerjakan tugas ini selama guru berhalangan hadir. Kumpulkan sebelum batas waktu.').slice(0, 5000),
      lampiran_url: CC.urlAman(p.tugas_link), lampiran_id: lampiranId || '', lampiran_nama: lampiranId ? CC.str((p.tugas_pdf || {}).nama).slice(0, 150) : '', mulai: mulai, tenggat: tenggat,
      boleh_terlambat: 'N', jenis: 'Formatif', sumber: 'Titip', id_izin: idIzin || '', status: 'Terbit', id_asesmen: '', dibuat: CC.wib().iso };
    CC.env.db.insert('Tugas_KB', [row]); hasil.push(row);
  });
  return hasil;
};
