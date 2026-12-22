/* =====================================================================
 * SIMONIKA — DATA AWAL (wajib, dipakai setup) & DATA CONTOH (opsional)
 * DATA_AWAL  : Hikmah, jenis pelanggaran, profil lembaga, lokasi bawaan.
 * contohData : sekolah fiktif lengkap untuk MODE DEMO peramban & uji coba
 *              server (isiDataContoh). Deterministik (PRNG berbenih) dan
 *              relatif terhadap tanggal hari ini. Semua nama FIKTIF.
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};

CC.DATA_AWAL = {
  Hikmah: [
    { kategori: 'Hadits', sumber: 'HR. Bukhari & Muslim', teks_arab: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ', terjemah: 'Sesungguhnya setiap amal tergantung pada niatnya.', hikmah: 'Luruskan niat setiap memulai pekerjaan dan pembelajaran.', sasaran: 'SEMUA' },
    { kategori: 'Hadits', sumber: 'HR. Ibnu Majah', teks_arab: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ', terjemah: 'Menuntut ilmu itu wajib atas setiap muslim.', hikmah: 'Hadir tepat waktu adalah bagian dari kesungguhan menuntut ilmu.', sasaran: 'SISWA' },
    { kategori: 'Hadits', sumber: 'HR. Bukhari', teks_arab: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', terjemah: 'Sebaik-baik kalian adalah yang mempelajari Al-Qur\'an dan mengajarkannya.', hikmah: 'Jaga target tilawah dan hafalan harian.', sasaran: 'SEMUA' },
    { kategori: 'Hadits', sumber: 'HR. Al-Baihaqi', teks_arab: 'إِنَّ اللهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ', terjemah: 'Allah mencintai seseorang yang apabila bekerja, ia menyempurnakannya.', hikmah: 'Kinerja terbaik adalah amanah, bukan sekadar kewajiban administrasi.', sasaran: 'PEGAWAI' },
    { kategori: 'Hadits', sumber: 'HR. Muslim', teks_arab: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ', terjemah: 'Muslim sejati adalah yang orang lain selamat dari lisan dan tangannya.', hikmah: 'Sekolah tanpa perundungan dimulai dari menjaga lisan dan sikap.', sasaran: 'SISWA' },
    { kategori: 'Ayat', sumber: 'QS. Al-Mujadilah: 11', teks_arab: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ', terjemah: 'Allah mengangkat orang-orang beriman dan berilmu beberapa derajat.', hikmah: 'Ilmu dan iman adalah dua sayap kemuliaan.', sasaran: 'SEMUA' },
    { kategori: 'Hadits', sumber: 'HR. Ahmad', teks_arab: 'خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ', terjemah: 'Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lain.', hikmah: 'Layani siswa dan orang tua dengan sepenuh hati.', sasaran: 'PEGAWAI' },
    { kategori: 'Hadits', sumber: 'HR. Tirmidzi', teks_arab: 'الدَّالُّ عَلَى الْخَيْرِ كَفَاعِلِهِ', terjemah: 'Orang yang menunjukkan kebaikan seperti orang yang mengerjakannya.', hikmah: 'Berbagi materi dan inovasi adalah amal jariyah.', sasaran: 'SEMUA' }
  ],
  Jenis_Pelanggaran: [
    ['Terlambat masuk sekolah', 'Ringan', 2], ['Tidak memakai atribut lengkap', 'Ringan', 3], ['Tidak mengerjakan tugas', 'Ringan', 2],
    ['Membuang sampah sembarangan', 'Ringan', 2], ['Alpa / bolos pelajaran', 'Sedang', 5], ['Membawa HP saat KBM tanpa izin', 'Sedang', 5],
    ['Keluar sekolah tanpa izin', 'Sedang', 10], ['Berkata kasar / tidak sopan', 'Sedang', 10], ['Merokok', 'Berat', 25],
    ['Berkelahi', 'Berat', 30], ['Perundungan (bullying)', 'Berat', 40], ['Merusak fasilitas sekolah', 'Berat', 25]
  ],
  Profil_Lembaga: {
    nama: 'SMA Muhammadiyah Pangandaran', npsn: '20200000', akreditasi: 'A', alamat: 'Jalan Raya Merdeka No 27, Kel Pananjung, Kec Pangandaran, Jawa Barat 46396',
    telepon: '(0265) 000000', email: 'sma.muh.pangandaran@contoh.sch.id', website: '', kepala_sekolah: '', nip_kepala: '', ketua_yayasan: '',
    visi: 'Terwujudnya generasi Islami yang unggul dalam prestasi, berakhlak mulia, dan berwawasan lingkungan.',
    misi: 'Menyelenggarakan pembelajaran bermutu berbasis nilai-nilai Al-Islam dan Kemuhammadiyahan.', tagline: 'Islami · Unggul · Berkemajuan', logo_id: '', kop_surat: '',
    kop_induk: 'MAJELIS PENDIDIKAN DASAR DAN MENENGAH MUHAMMADIYAH', kop_cabang: 'PIMPINAN DAERAH MUHAMMADIYAH PANGANDARAN', kota_ttd: 'Pangandaran'
  },
  Lokasi: [{ id: 'LOK-UTAMA', nama: 'Gedung Utama Sekolah', lat: -7.6866, lng: 108.6500, radius_m: 120, qr_versi: 1, aktif: 'YA' }]
};

/* Baris siap-tulis untuk setup (hanya diisi bila tabelnya masih kosong) */
/* baris awal yang tetap ditambahkan saat setup diulang walau tabelnya sudah berisi (fitur baru) */
CC.BARIS_WAJIB = { Jenis_Pelanggaran: ['JP-TLT3'] };
CC.barisAwal = function () {
  var o = {};
  o.Hikmah = CC.DATA_AWAL.Hikmah.map(function (h, i) { return Object.assign({ id: 'HKM-' + (i + 1), aktif: 'YA', urutan: i + 1 }, h); });
  o.Jenis_Pelanggaran = CC.DATA_AWAL.Jenis_Pelanggaran.map(function (j, i) { return { id: 'JP-' + ('0' + (i + 1)).slice(-2), nama: j[0], kategori: j[1], poin: j[2], aktif: 'YA' }; });
  if (CC.JENIS_TELAT) o.Jenis_Pelanggaran.push(Object.assign({}, CC.JENIS_TELAT));
  o.Profil_Lembaga = Object.keys(CC.DATA_AWAL.Profil_Lembaga).map(function (k) { return { kunci: k, nilai: CC.DATA_AWAL.Profil_Lembaga[k] }; });
  o.Lokasi = CC.DATA_AWAL.Lokasi.map(function (l) { return Object.assign({}, l); });
  o.Config = Object.keys(CC.CONFIG_BAWAAN).map(function (k) { return { kunci: k, nilai: CC.CONFIG_BAWAAN[k][0], keterangan: CC.CONFIG_BAWAAN[k][1] }; });
  return o;
};

/* ---------- Data contoh: sekolah fiktif ---------- */
CC.contohData = function (opsi) {
  opsi = opsi || {};
  var benih = 20262027, acak = function () { benih |= 0; benih = benih + 0x6D2B79F5 | 0; var t = Math.imul(benih ^ benih >>> 15, 1 | benih); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  var pilih = function (a) { return a[Math.floor(acak() * a.length)]; }, antara = function (a, b) { return a + Math.floor(acak() * (b - a + 1)); };
  var dua = function (n) { return ('0' + n).slice(-2); }, w = CC.wib(), hari = w.tgl, ta = CC.CONFIG_BAWAAN.TA_AKTIF[0];
  var noUrut = 0, idn = function (p) { noUrut++; return p + '-' + ('00000' + noUrut).slice(-5); };
  var sandi = opsi.sandi || 'demo1234', salt = CC.env.uuid(), hash = CC.env.hash(sandi, salt);
  var D = { Users: [], Siswa: [], Pegawai: [], OrangTua_Siswa: [], Kelas: [], Mapel: [], Penugasan_Mengajar: [], Pengumuman: [], BerkasKu: [],
    Presensi_Pegawai: [], Hari_Libur: [], Jurnal_KBM: [], Sesi_Absensi: [], Presensi_Mapel: [], Kelas_Belajar: [], Episode: [], Materi_Dokumen: [], Progres_Belajar: [],
    SKP: [], Inovasi: [], Asesmen_Nilai: [], Kendali_Mutu: [], Presensi_Siswa_Harian: [], Pelanggaran: [], Poin_Rekap: [], SP: [], AlquranKU: [], Tadarus: [],
    Catatan_BK: [], Rekap_Hadir: [], Konseling: [], Tagihan: [], Pembayaran: [], Potongan_Tagihan: [], Laporan: [], Tindak_Lanjut: [], Audit_Log: [], Tugas_KB: [], Jawaban_Tugas: [] };
  var akun = function (username, role, sub, ref, nama) { D.Users.push({ id: 'USR-' + username, username: username, hash_sandi: hash, salt: salt, role: role, sub_role: sub || '', ref_id: ref || '', nama: nama, status: 'aktif', wajib_ganti: opsi.wajibGanti ? 'Y' : 'N', last_login: '', dibuat: hari }); };
  var hp = function () { return '08' + pilih(['12', '13', '21', '52', '57', '77', '78']) + String(antara(10000000, 99999999)); };
  var lahir = function (thn) { return thn + '-' + dua(antara(1, 12)) + '-' + dua(antara(1, 28)); };

  /* Mapel & kelas */
  [['PAI', 'Pendidikan Agama Islam', 'Umum'], ['ISMUBA', 'Al-Islam & Kemuhammadiyahan', 'Muatan Lokal'], ['BAR', 'Bahasa Arab', 'Muatan Lokal'], ['MTK', 'Matematika', 'Umum'],
   ['BIN', 'Bahasa Indonesia', 'Umum'], ['BIG', 'Bahasa Inggris', 'Umum'], ['FIS', 'Fisika', 'Peminatan'], ['BIO', 'Biologi', 'Peminatan'], ['SEJ', 'Sejarah', 'Umum'],
   ['EKO', 'Ekonomi', 'Peminatan'], ['PJOK', 'PJOK', 'Umum'], ['INF', 'Informatika', 'Umum']].forEach(function (m) { D.Mapel.push({ id: m[0], nama: m[1], kelompok: m[2], kkm: 75 }); });
  /* Pegawai */
  var peg = [
    ['KS', 'Drs. Hidayat Nurjaman, M.Pd.', 'Kepala Sekolah', 'Pimpinan', 'L'], ['WK', 'Rina Marlina, S.Pd., M.Pd.', 'Wakasek Kurikulum', 'Guru', 'P'],
    ['G1', 'Euis Komariah, S.Pd.', 'Guru Matematika', 'Guru', 'P'], ['G2', 'Dedi Kurniawan, S.Pd.I.', 'Guru PAI', 'Guru', 'L'],
    ['G3', 'Nurul Hidayah, S.Pd.', 'Guru Bahasa Inggris', 'Guru', 'P'], ['G4', 'Hendra Gunawan, S.Si.', 'Guru Fisika', 'Guru', 'L'],
    ['G5', 'Yuyun Yuniarti, S.Pd.', 'Guru Bahasa Indonesia', 'Guru', 'P'], ['G6', 'Ujang Rahmat, S.Pd.', 'Wakasek Kesiswaan / Guru PJOK', 'Guru', 'L'],
    ['G7', 'Lilis Suryani, S.Psi.', 'Guru BK', 'BK', 'P'], ['G8', 'Agus Setiawan, S.Kom.', 'Guru Informatika', 'Guru', 'L'],
    ['G9', 'Rahmat Hidayat, Lc.', 'Guru Bahasa Arab & ISMUBA', 'Guru', 'L'], ['G10', 'Wulan Septiani, S.Pd.', 'Guru Biologi', 'Guru', 'P'],
    ['G11', 'Iwan Ridwan, S.Pd.', 'Guru Sejarah & Ekonomi', 'Guru', 'L'],
    ['TU1', 'Yayan Sopyan, A.Md.', 'Kepala Tata Usaha', 'Tendik', 'L'], ['TU2', 'Neneng Rohmawati, S.E.', 'Bendahara', 'Tendik', 'P']
  ], NIP = {};
  peg.forEach(function (g, i) {
    var nip = '19' + antara(75, 95) + dua(antara(1, 12)) + dua(antara(1, 28)) + '20' + dua(antara(10, 22)) + dua(antara(1, 12)) + (i % 2 ? '2' : '1') + ('00' + (i + 1)).slice(-3);
    NIP[g[0]] = nip;
    D.Pegawai.push({ id: nip, NIP: nip, NUPTK: String(antara(1000000000, 9999999999)) + dua(i), nama: g[1], jabatan: g[2], kategori: g[3], jenis_kelamin: g[4], no_wa: hp(), email: '', tgl_lahir: lahir(antara(1975, 1995)), foto_id: '', status: 'aktif' });
  });
  /* ulang tahun hari ini — untuk menu Birthday */
  D.Pegawai[4].tgl_lahir = '1988' + hari.slice(4);
  /* Kelas */
  var kelas = [['x-1', 'X-1', 'X', 'G1'], ['x-2', 'X-2', 'X', 'G3'], ['xi-1', 'XI-1', 'XI', 'G4'], ['xi-2', 'XI-2', 'XI', 'G5'], ['xii-1', 'XII-1', 'XII', 'G10'], ['xii-2', 'XII-2', 'XII', 'G11']];
  kelas.forEach(function (k) { D.Kelas.push({ id: k[0], nama: k[1], tingkat: k[2], jurusan: k[2] === 'X' ? 'Umum' : 'MIPA/IPS', wali_kelas: NIP[k[3]], tahun_ajaran: ta }); });
  /* Penugasan: [kodeGuru, mapel, [kelas]] */
  var tugas = [['G1', 'MTK', ['x-1', 'x-2', 'xi-1', 'xi-2']], ['WK', 'MTK', ['xii-1', 'xii-2']], ['G2', 'PAI', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']],
    ['G3', 'BIG', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']], ['G4', 'FIS', ['x-1', 'x-2', 'xi-1', 'xii-1']], ['G5', 'BIN', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']],
    ['G6', 'PJOK', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']], ['G8', 'INF', ['x-1', 'x-2', 'xi-1', 'xi-2']], ['G9', 'BAR', ['x-1', 'x-2', 'xi-1', 'xi-2']],
    ['G9', 'ISMUBA', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']], ['G10', 'BIO', ['x-1', 'x-2', 'xi-1', 'xii-1']], ['G11', 'SEJ', ['x-1', 'x-2', 'xi-2', 'xii-2']], ['G11', 'EKO', ['xi-2', 'xii-2']]];
  tugas.forEach(function (t) { t[2].forEach(function (k) { D.Penugasan_Mengajar.push({ id: 'PNG-' + t[0] + '-' + t[1] + '-' + k, NIP: NIP[t[0]], id_mapel: t[1], id_kelas: k, tahun_ajaran: ta, jam_per_minggu: antara(2, 4) }); }); });
  /* Siswa (20 per kelas) */
  var depanL = ['Muhammad', 'Ahmad', 'Rizki', 'Fajar', 'Dimas', 'Ilham', 'Raka', 'Bagas', 'Fikri', 'Galih', 'Hafiz', 'Naufal', 'Rafli', 'Zidan', 'Yusuf', 'Daffa'];
  var depanP = ['Aisyah', 'Siti', 'Nabila', 'Putri', 'Zahra', 'Salsabila', 'Annisa', 'Rahma', 'Khansa', 'Nayla', 'Fitri', 'Hana', 'Azzahra', 'Kayla', 'Alya', 'Syifa'];
  var belakang = ['Ramadhan', 'Hidayat', 'Nugraha', 'Permana', 'Saputra', 'Lestari', 'Maulana', 'Fauziah', 'Kurnia', 'Pratama', 'Rahayu', 'Setiawan', 'Firdaus', 'Wahyudi', 'Nurjanah', 'Sulaeman'];
  var nisUrut = 0, SISWA = [], CITA = ['Dokter', 'Guru', 'Polisi', 'Insinyur', 'Programmer', 'Perawat', 'Pengusaha', 'TNI', 'Arsitek', 'Ustadz/Ustadzah', 'Bidan', 'Akuntan', 'Pilot', 'Desainer', 'Apoteker', 'Hafiz Qur\'an'];
  kelas.forEach(function (k) {
    var masuk = k[2] === 'X' ? 2026 : k[2] === 'XI' ? 2025 : 2024;
    for (var i = 0; i < 20; i++) {
      nisUrut++;
      var jk = acak() < 0.5 ? 'L' : 'P', nama = pilih(jk === 'L' ? depanL : depanP) + ' ' + pilih(belakang), nis = String(masuk).slice(2) + '10' + ('000' + nisUrut).slice(-3);
      var ortu = (jk === 'L' ? 'Bpk. ' : 'Ibu ') + pilih(['Asep', 'Dadang', 'Eem', 'Iis', 'Cecep', 'Neni', 'Ade', 'Yanti', 'Wawan', 'Tati']) + ' ' + pilih(belakang);
      var s = { id: nis, NIS: nis, NISN: '00' + antara(60000000, 99999999), nama: nama, jenis_kelamin: jk, tempat_lahir: pilih(['Pangandaran', 'Ciamis', 'Banjar', 'Tasikmalaya', 'Cijulang']), tgl_lahir: lahir(masuk - 15 - (acak() < 0.3 ? 1 : 0)),
        kelas: k[0], tahun_masuk: String(masuk), qr_token: CC.env.acak(6), nama_ortu: ortu, no_wa_ortu: hp(), email_ortu: '', alamat: 'Kec. ' + pilih(['Pangandaran', 'Parigi', 'Sidamulih', 'Kalipucang', 'Cijulang']) + ', Kab. Pangandaran', foto_id: '', status: 'aktif', keterangan: '',
        program: /-1$/.test(k[0]) ? 'IPA' : 'IPS', cita_cita: CITA[nisUrut % CITA.length], no_wa: nisUrut % 5 === 0 ? '' : '08' + ['13', '21', '52', '77', '57'][nisUrut % 5] + String(10000000 + (nisUrut * 7919351) % 89999999) };
      D.Siswa.push(s); SISWA.push(s);
      akun(nis, 'SW', '', nis, nama);
      akun('ortu' + nis, 'OT', '', '', ortu);
      D.OrangTua_Siswa.push({ id: 'OTS-' + nis, id_user_ortu: 'USR-ortu' + nis, NIS: nis, hubungan: jk === 'L' ? 'Ayah' : 'Ibu' });
    }
  });
  SISWA[2].tgl_lahir = '2010' + hari.slice(4);                                    // siswa berulang tahun hari ini
  /* Akun staf (username mudah untuk demo) */
  akun('admin', 'SA', '', '', 'Administrator Sistem');
  akun('kepsek', 'KS', '', NIP.KS, D.Pegawai[0].nama);
  akun('wakakur', 'WK GR', 'GURU KURIKULUM', NIP.WK, D.Pegawai[1].nama);
  akun('yayasan', 'KY', '', '', 'H. Mamat Rahmatullah (Ketua Yayasan)');
  akun('pengawas', 'PP', '', '', 'Dr. Budi Santosa, M.M. (Pengawas)');
  akun('guru', 'GR', 'GURU WALI', NIP.G1, D.Pegawai[2].nama);
  akun('bk', 'GR', 'BK', NIP.G7, D.Pegawai[8].nama);
  akun('kesiswaan', 'WK GR', 'GURU KESISWAAN', NIP.G6, D.Pegawai[7].nama);
  akun('tu', 'TU', 'KTU', NIP.TU1, D.Pegawai[13].nama);
  akun('bendahara', 'TU', 'BENDAHARA', NIP.TU2, D.Pegawai[14].nama);
  ['G2', 'G3', 'G4', 'G5', 'G8', 'G9', 'G10', 'G11'].forEach(function (g) { var p = D.Pegawai.filter(function (x) { return x.NIP === NIP[g]; })[0]; akun(NIP[g], 'GR', kelas.some(function (k) { return k[3] === g; }) ? 'GURU WALI' : 'GURU', NIP[g], p.nama); });
  /* akun pintasan siswa & ortu untuk demo = siswa pertama X-1 */
  akun('siswa', 'SW', '', SISWA[0].NIS, SISWA[0].nama);
  akun('ortu', 'OT', '', '', SISWA[0].nama_ortu);
  D.OrangTua_Siswa.push({ id: 'OTS-demo', id_user_ortu: 'USR-ortu', NIS: SISWA[0].NIS, hubungan: 'Wali' });

  /* Hari sekolah (Senin–Jumat) mundur dari hari ini */
  var hariSekolah = function (n) { var a = [], d = hari; while (a.length < n) { var dow = new Date(d + 'T00:00:00Z').getUTCDay(); if (dow >= 1 && dow <= 5) a.push(d); d = CC.tambahHari(d, -1); } return a.reverse(); };
  var lalu = hariSekolah(16).filter(function (d) { return d < hari; }).slice(-12);
  /* Presensi pegawai */
  var staf = D.Pegawai.filter(function (p) { return p.kategori !== 'Pimpinan' || true; });
  lalu.concat([hari]).forEach(function (d) {
    staf.forEach(function (p) {
      var r = acak(); if (d === hari && (w.menit < 6 * 60 + 30 || r < 0.15)) return;
      if (r < 0.05) { D.Presensi_Pegawai.push({ id: idn('PPG'), tanggal: d, NIP: p.NIP, jam_masuk: '', jam_pulang: '', status: pilih(['Izin', 'Sakit', 'Dinas']), metode: 'Surat', keterangan: 'Contoh', akurasi_m: '', jarak_m: '', id_lokasi: '', anomali: '' }); return; }
      var m = antara(6 * 60 + 20, 7 * 60 + 12), jm = dua(Math.floor(m / 60)) + ':' + dua(m % 60), plg = d === hari && w.menit < 15 * 60 ? '' : dua(15) + ':' + dua(antara(0, 40));
      D.Presensi_Pegawai.push({ id: idn('PPG'), tanggal: d, NIP: p.NIP, jam_masuk: jm, jam_pulang: plg, lat_masuk: -7.6866 + (acak() - 0.5) / 2000, lng_masuk: 108.65 + (acak() - 0.5) / 2000, jarak_m: antara(5, 80), akurasi_m: antara(8, 30), metode: 'GPS', status: m > 7 * 60 ? 'Terlambat' : 'Tepat', keterangan: '', lampiran_id: '', id_lokasi: 'LOK-UTAMA', anomali: '' });
    });
  });
  /* v1.3 — data tambahan dengan PRNG terpisah (urutan data lama tetap sama) */
  var benih2 = 777013, acak2 = function () { benih2 |= 0; benih2 = benih2 + 0x6D2B79F5 | 0; var t = Math.imul(benih2 ^ benih2 >>> 15, 1 | benih2); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  var pilih2 = function (a) { return a[Math.floor(acak2() * a.length)]; }, antara2 = function (a, b) { return a + Math.floor(acak2() * (b - a + 1)); };
  var th = +hari.slice(0, 4);
  [[th + '-08-17', 'HUT Kemerdekaan RI', 'Libur Nasional'], [th + '-11-18', 'Milad Muhammadiyah', 'Libur Persyarikatan'], [th + '-11-25', 'Hari Guru Nasional', 'Libur Akademik'],
   [th + '-12-25', 'Hari Raya Natal', 'Libur Nasional'], [(th + 1) + '-01-01', 'Tahun Baru Masehi', 'Libur Nasional']].forEach(function (x, i) {
    D.Hari_Libur.push({ id: 'LBR-' + (i + 1), tanggal: x[0], nama: x[1], jenis: x[2], berlaku: 'Semua', oleh: 'Admin' });
  });
  var merah = {}; D.Hari_Libur.forEach(function (x) { merah[x.tanggal] = 1; });
  var kerjaPeg = function (d) { return new Date(d + 'T00:00:00Z').getUTCDay() !== 0 && !merah[d]; };
  /* hapus catatan pada hari libur, lalu lengkapi Sabtu & hari kerja ±5 minggu terakhir */
  D.Presensi_Pegawai = D.Presensi_Pegawai.filter(function (r) { return kerjaPeg(r.tanggal); });
  var sudahAda = {}; D.Presensi_Pegawai.forEach(function (r) { sudahAda[r.NIP + '|' + r.tanggal] = 1; });
  var KELAS_TINGGAL = ['X-1 & XI-2 (Jam 1-4)', 'X-2 (Jam 3-6)', 'XI-1 (Jam 5-8)', 'XII-1 & XII-2 (Jam 1-3)'];
  for (var dd = 35; dd >= 1; dd--) {
    var tg = CC.tambahHari(hari, -dd); if (!kerjaPeg(tg)) continue;
    D.Pegawai.forEach(function (p, pi) {
      if (sudahAda[p.NIP + '|' + tg]) return;
      var r = acak2(), lemah = pi === 12 || pi === 9;                                // dua pegawai dengan kehadiran rendah (contoh pembinaan)
      if (lemah && r < 0.32) return;                                                  // tidak absen = alpa
      if (r < 0.04) { D.Presensi_Pegawai.push({ id: idn('PPG'), tanggal: tg, NIP: p.NIP, jam_masuk: '', jam_pulang: '', status: pilih2(['Izin', 'Sakit', 'Dinas']), metode: 'Surat', keterangan: 'Contoh', akurasi_m: '', jarak_m: '', id_lokasi: '', anomali: '' }); return; }
      var m = antara2(6 * 60 + 18, pi === 6 ? 7 * 60 + 25 : 7 * 60 + 9), jm = dua(Math.floor(m / 60)) + ':' + dua(m % 60);
      D.Presensi_Pegawai.push({ id: idn('PPG'), tanggal: tg, NIP: p.NIP, jam_masuk: jm, jam_pulang: acak2() < 0.06 ? '' : '15:' + dua(antara2(0, 45)), lat_masuk: -7.6866 + (acak2() - 0.5) / 2000, lng_masuk: 108.65 + (acak2() - 0.5) / 2000, jarak_m: antara2(5, 80), akurasi_m: antara2(8, 30), metode: 'GPS', status: m > 7 * 60 ? 'Terlambat' : 'Tepat', keterangan: '', lampiran_id: '', id_lokasi: 'LOK-UTAMA', anomali: '' });
    });
  }
  /* dua pegawai "perlu pembinaan": sebagian catatan bulan ini ikut dihapus agar persentasenya < 75% */
  var nipLemah = {}; [9, 12].forEach(function (i) { if (D.Pegawai[i]) nipLemah[D.Pegawai[i].NIP] = 1; });
  D.Presensi_Pegawai = D.Presensi_Pegawai.filter(function (r) { return !(nipLemah[r.NIP] && r.tanggal.slice(0, 7) === hari.slice(0, 7) && r.tanggal !== hari && acak2() < 0.24); });
  D.Presensi_Pegawai.forEach(function (r) {
    if (r.status === 'Izin') { r.jenis_izin = 'Izin Keperluan Keluarga/Penting'; r.keterangan = 'Menghadiri acara keluarga'; r.kelas_ditinggal = pilih2(KELAS_TINGGAL); r.tugas_link = 'https://drive.google.com/drive/folders/contoh-tugas'; }
    else if (r.status === 'Sakit') { r.jenis_izin = 'Sakit (dengan surat dokter)'; r.keterangan = 'Istirahat sesuai anjuran dokter'; r.kelas_ditinggal = pilih2(KELAS_TINGGAL); }
    else if (r.status === 'Dinas') { r.jenis_izin = 'Dinas Luar / Tugas Sekolah'; r.keterangan = 'Rapat MKKS / undangan Dikdasmen'; }
  });
  D.Presensi_Pegawai.sort(function (a, b) { return a.tanggal < b.tanggal ? -1 : a.tanggal > b.tanggal ? 1 : 0; });
  var TEMPAT = ['Ciamis', 'Pangandaran', 'Tasikmalaya', 'Banjar', 'Garut', 'Kuningan', 'Bandung', 'Cilacap'];
  D.Pegawai.forEach(function (p, pi) {
    p.tempat_lahir = pilih2(TEMPAT);
    p.tmt = antara2(2004, 2021) + '-' + pilih2(['07-01', '07-15', '01-02', '08-01']);
    p.status_kepegawaian = pi === 0 ? 'PNS DPK' : pi === 13 ? 'GTY' : pilih2(['GTY', 'GTY', 'GTT', 'PNS DPK', 'PPPK', 'Honorer']);
  });
  /* milad dalam 12 hari ke depan untuk contoh "Urutan Terdekat" */
  D.Pegawai[1].tgl_lahir = '1989' + CC.tambahHari(hari, 12).slice(4);
  D.Pegawai[7].tgl_lahir = '1984' + CC.tambahHari(hari, 26).slice(4);

  /* Jurnal KBM + sesi + presensi mapel + rekap hadir */
  var baris = 2, rekap = {}, rk = function (nis, bulan) { var k = nis + '|' + bulan; return rekap[k] = rekap[k] || { id: k, NIS: nis, bulan: bulan, H: 0, I: 0, S: 0, A: 0, sesi: 0, per_mapel: {}, datang: 0, terlambat: 0, diperbarui: hari }; };
  var materi = { MTK: ['Persamaan Kuadrat', 'Fungsi Eksponen', 'Trigonometri Dasar', 'Statistika Data Tunggal'], PAI: ['Iman kepada Kitab Allah', 'Adab Menuntut Ilmu', 'Zakat & Infak'], BIG: ['Descriptive Text', 'Procedure Text', 'Asking & Giving Opinion'],
    FIS: ['Gerak Lurus', 'Hukum Newton', 'Usaha & Energi'], BIN: ['Teks Eksposisi', 'Teks Anekdot', 'Hikayat'], PJOK: ['Bola Voli: Passing', 'Atletik: Lari Jarak Pendek'], INF: ['Berpikir Komputasional', 'Algoritma & Pemrograman'],
    BAR: ['Mufrodat Sekolah', 'Hiwar Perkenalan'], ISMUBA: ['Sejarah Muhammadiyah', 'Kepribadian Muhammadiyah'], BIO: ['Keanekaragaman Hayati', 'Sel'], SEJ: ['Kerajaan Islam di Nusantara', 'Pergerakan Nasional'], EKO: ['Permintaan & Penawaran', 'Bank Syariah'] };
  lalu.forEach(function (d, di) {
    tugas.forEach(function (t) {
      t[2].forEach(function (k, ki) {
        if ((di + ki + t[1].length) % 4) return;                                    // ±1 sesi per penugasan per 4 hari
        var roster = SISWA.filter(function (s) { return s.kelas === k; }), idJ = idn('JRN'), idS = idn('SES'), h = 0, rows = [];
        var mulai = antara(7, 13), jam = dua(mulai) + ':' + pilih(['00', '15', '30']);
        roster.forEach(function (s) {
          var r = acak(), st = r < 0.86 ? 'H' : r < 0.92 ? 'I' : r < 0.96 ? 'S' : 'A'; if (st === 'H') h++;
          rows.push({ id: idn('PMP'), id_sesi: idS, NIS: s.NIS, waktu: st === 'H' ? d + ' ' + dua(mulai) + ':' + dua(antara(0, 9)) : '', metode: st === 'H' ? pilih(['QR Sesi', 'QR Sesi', 'Scan Kartu']) : st === 'A' ? 'Otomatis' : 'Manual', lat: '', lng: '', jarak_m: '', status: st, alasan: st === 'I' || st === 'S' ? 'Surat orang tua' : '' });
          var x = rk(s.NIS, d.slice(0, 7)); x[st]++; x.sesi++; var pm = x.per_mapel[t[1]] = x.per_mapel[t[1]] || { H: 0, I: 0, S: 0, A: 0 }; pm[st]++;
        });
        var umur = lalu.length - di, status = umur > 4 ? 'Valid' : umur > 1 ? 'Diajukan' : 'Diajukan';
        if (di === lalu.length - 3 && t[0] === 'G1' && ki === 0) status = 'Ditolak';
        D.Jurnal_KBM.push({ id: idJ, tanggal: d, jam_ke: String(antara(1, 8)), NIP: NIP[t[0]], id_kelas: k, id_mapel: t[1], materi: pilih(materi[t[1]] || ['Materi pokok']), tujuan: 'Peserta didik mampu memahami konsep dan menerapkannya.', lampiran: '[]',
          ringkasan_hadir: h + '/' + roster.length + ' (' + Math.round(h / roster.length * 100) + '%)', hadir: h, total: roster.length, status: status, validator: status === 'Valid' ? D.Pegawai[1].nama : status === 'Ditolak' ? D.Pegawai[1].nama : '',
          catatan_validasi: status === 'Ditolak' ? 'Lengkapi tujuan pembelajaran & lampiran bahan ajar.' : '', dibuka: d + ' ' + jam + ':00', ditutup: d + ' ' + dua(mulai + 1) + ':' + pilih(['20', '30', '45']) + ':00' });
        D.Sesi_Absensi.push({ id: idS, id_jurnal: idJ, token_aktif: 'HMAC-dinamis', mulai: d + ' ' + jam + ':00', akhir: d + ' ' + dua(mulai + 1) + ':30:00', id_lokasi: '', mode_qr: 'keduanya', status: 'Selesai', baris_awal: baris, jumlah_baris: rows.length });
        baris += rows.length; D.Presensi_Mapel = D.Presensi_Mapel.concat(rows);
      });
    });
  });
  /* Presensi datang (gerbang) hari-hari lalu → rekap datang/terlambat */
  lalu.slice(-5).concat(w.menit >= 7 * 60 ? [hari] : []).forEach(function (d) {
    SISWA.forEach(function (s) {
      if (acak() < 0.06) return;
      var m = antara(6 * 60 + 15, 7 * 60 + 10), telat = m > 7 * 60;
      D.Presensi_Siswa_Harian.push({ id: idn('PSH'), tanggal: d, NIS: s.NIS, jam_datang: dua(Math.floor(m / 60)) + ':' + dua(m % 60), metode: 'Scan Kartu', status: telat ? 'Terlambat' : 'Tepat', pencatat: D.Pegawai[13].nama });
      var x = rk(s.NIS, d.slice(0, 7)); x.datang++; if (telat) x.terlambat++;
    });
  });
  Object.keys(rekap).forEach(function (k) { var x = rekap[k]; x.per_mapel = JSON.stringify(x.per_mapel); D.Rekap_Hadir.push(x); });

  /* Kedisiplinan & SP */
  var JP = CC.barisAwal().Jenis_Pelanggaran, poin = {};
  for (var i = 0; i < 34; i++) {
    var s = SISWA[antara(0, SISWA.length - 1)], j = acak() < 0.8 ? JP[antara(0, 7)] : JP[antara(8, 9)], d = pilih(lalu);
    D.Pelanggaran.push({ id: idn('PLG'), tanggal: d, NIS: s.NIS, id_jenis: j.id, poin: j.poin, pencatat: D.Pegawai[7].nama, bukti_id: '', catatan: '' });
    poin[s.NIS] = (poin[s.NIS] || 0) + j.poin;
  }
  [SISWA[25], SISWA[47]].forEach(function (s, k) { D.Pelanggaran.push({ id: idn('PLG'), tanggal: lalu[lalu.length - 2 - k], NIS: s.NIS, id_jenis: 'JP-10', poin: 30, pencatat: D.Pegawai[7].nama, bukti_id: '', catatan: 'Ditangani Kesiswaan & BK' }); poin[s.NIS] = (poin[s.NIS] || 0) + 30; });
  /* poin otomatis terlambat ≥3× sepekan (tanpa PRNG: dihitung dari presensi gerbang di atas) */
  (function () {
    var tl = {}, lbl = function (t) { return CC.tglLabel(t).replace(/^\w+, /, ''); };
    D.Presensi_Siswa_Harian.forEach(function (r) { if (r.status !== 'Terlambat') return; var k = r.NIS + '|' + CC.seninDari(r.tanggal); (tl[k] = tl[k] || []).push(r.tanggal); });
    Object.keys(tl).sort().forEach(function (k) {
      var t = tl[k].sort(), nis = k.split('|')[0], sen = k.split('|')[1]; if (t.length < 3) return;
      D.Pelanggaran.push({ id: 'TLT-' + nis + '-' + sen, tanggal: t[2], NIS: nis, id_jenis: 'JP-TLT3', poin: 5, pencatat: 'Sistem (otomatis)', bukti_id: '', catatan: 'Terlambat datang ' + t.length + '× pada pekan ' + lbl(sen) + ' – ' + lbl(CC.tambahHari(sen, 6)) + ': ' + t.map(lbl).join(', ') + '.' });
      poin[nis] = (poin[nis] || 0) + 5;
    });
  })();
  Object.keys(poin).forEach(function (nis) {
    var lvl = poin[nis] >= 75 ? 3 : poin[nis] >= 50 ? 2 : poin[nis] >= 25 ? 1 : 0;
    D.Poin_Rekap.push({ NIS: nis, total_poin: poin[nis], level_sp_terakhir: lvl || '', update_terakhir: hari });
    if (lvl) {
      var terbit = nis === SISWA[25].NIS, th = hari.slice(0, 4);
      D.SP.push({ id: idn('SP'), nomor: terbit ? '001/SP-' + lvl + '/SMA-MP/' + th : '', NIS: nis, tingkat: lvl, tanggal: lalu[lalu.length - 2], total_poin: poin[nis], alasan: 'Akumulasi poin pelanggaran mencapai ' + poin[nis], status: terbit ? 'Terbit' : 'Usulan',
        pengusul: D.Pegawai[7].nama, penyetuju: terbit ? D.Pegawai[0].nama : '', tgl_setuju: terbit ? lalu[lalu.length - 1] : '', catatan: '', file_pdf_id: '', kode_verifikasi: terbit ? CC.env.hmac('SP|contoh|' + nis, 'QR').slice(0, 12) : '' });
    }
  });
  /* Al-Qur'anku */
  SISWA.forEach(function (s, i) {
    if (i % 3) return;
    for (var k = 0; k < antara(2, 6); k++) D.AlquranKU.push({ id: idn('QRN'), tanggal: pilih(lalu), NIS: s.NIS, kegiatan: pilih(['Tilawah', 'Tilawah', 'Hafalan', 'Murajaah']), surah_ayat: pilih(['Al-Mulk 1-15', 'Al-Kahfi 1-10', 'An-Naba 1-20', 'Yasin 1-30', 'Ar-Rahman 1-25']), jumlah: antara(5, 30), satuan: 'ayat', paraf_guru: acak() < 0.7 ? D.Pegawai[3].nama : '', status: acak() < 0.7 ? 'Diparaf' : 'Menunggu', catatan: '' });
  });
  /* BK */
  [SISWA[25], SISWA[47], SISWA[3]].forEach(function (s, k) {
    D.Catatan_BK.push({ id: idn('CBK'), NIS: s.NIS, tanggal: lalu[lalu.length - 1 - k], kategori: pilih(['Pribadi', 'Belajar', 'Sosial']), catatan: 'Ananda sudah mendapat pendampingan dan menunjukkan perkembangan positif.', tampil_ke_ortu: 'Y', BK: D.Pegawai[8].nama });
    D.Konseling.push({ id: idn('KSL'), NIS: s.NIS, tanggal: lalu[lalu.length - 2 - k], topik: pilih(['Motivasi belajar', 'Konflik teman sebaya', 'Manajemen waktu']), uraian: 'Sesi konseling individual.', tindak_lanjut: 'Pemantauan 2 pekan', BK: D.Pegawai[8].nama, status: k ? 'Selesai' : 'Proses' });
  });
  /* v1.5 Konseling BK: konsultasi daring, home visit, bakat-minat, arsip surat (ID & isi tetap, tanpa PRNG) */
  var bkNama = D.Pegawai[8].nama, sA = SISWA[0], sB = SISWA[25], sC = SISWA[47], jam = function (t, j) { return t + ' ' + j + ':00'; };
  D.Konsultasi = [
    { id: 'KSN-DEMO1', NIS: sA.NIS, dari: 'SW', id_user: 'USR-siswa', nama_pengaju: sA.nama, kategori: 'Belajar', topik: 'Sulit fokus belajar Fisika', preferensi: 'Chat di aplikasi', waktu_usul: '', status: 'Diproses', jadwal: '', tempat: '',
      percakapan: JSON.stringify([{ oleh: 'PENGAJU', nama: sA.nama, isi: 'Bu, saya sulit fokus saat belajar Fisika di rumah dan nilai saya turun. Bagaimana cara mengatur waktu belajarnya?', waktu: jam(lalu[lalu.length - 2], '19:12') },
        { oleh: 'BK', nama: bkNama, isi: 'Terima kasih sudah bercerita. Coba teknik Pomodoro: 25 menit belajar, 5 menit istirahat, ponsel diletakkan di luar kamar. Besok kita bahas jadwal belajarmu bersama, ya.', waktu: jam(lalu[lalu.length - 1], '08:15') }]),
      baru_untuk: 'PENGAJU', BK: bkNama, dibuat: jam(lalu[lalu.length - 2], '19:12'), diperbarui: jam(lalu[lalu.length - 1], '08:15'), id_konseling: '' },
    { id: 'KSN-DEMO2', NIS: sA.NIS, dari: 'OT', id_user: 'USR-ortu', nama_pengaju: sA.nama_ortu, kategori: 'Karier & Studi Lanjut', topik: 'Pilihan jurusan kelas XI', preferensi: 'Tatap muka di sekolah', waktu_usul: 'Hari kerja setelah pukul 13.00', status: 'Baru', jadwal: '', tempat: '',
      percakapan: JSON.stringify([{ oleh: 'PENGAJU', nama: sA.nama_ortu, isi: 'Assalamualaikum Bu, kami ingin berkonsultasi tentang pilihan jurusan anak kami untuk kelas XI. Anak suka Matematika tetapi kesulitan di Fisika.', waktu: jam(hari, '06:40') }]),
      baru_untuk: 'BK', BK: '', dibuat: jam(hari, '06:40'), diperbarui: jam(hari, '06:40'), id_konseling: '' },
    { id: 'KSN-DEMO3', NIS: sB.NIS, dari: 'SW', id_user: 'USR-' + sB.NIS, nama_pengaju: sB.nama, kategori: 'Sosial', topik: 'Merasa dijauhi teman sekelas', preferensi: 'Tatap muka di sekolah', waktu_usul: 'Jam istirahat', status: 'Dijadwalkan', jadwal: CC.tambahHari(hari, 1) + ' 10:00', tempat: 'Ruang BK',
      percakapan: JSON.stringify([{ oleh: 'PENGAJU', nama: sB.nama, isi: 'Saya merasa dijauhi teman sekelas sejak ada masalah di grup kelas. Saya ingin cerita langsung.', waktu: jam(lalu[lalu.length - 3], '12:05') },
        { oleh: 'BK', nama: bkNama, isi: 'Ibu siap mendengarkan. Kita bertemu langsung, ya.', waktu: jam(lalu[lalu.length - 2], '07:30') },
        { oleh: 'SISTEM', nama: bkNama, isi: 'Dijadwalkan: ' + CC.HARI[new Date(CC.tambahHari(hari, 1) + 'T00:00:00Z').getUTCDay()] + ', ' + CC.tglLabel(CC.tambahHari(hari, 1)) + ' pukul 10:00 · Ruang BK', waktu: jam(lalu[lalu.length - 2], '07:31') }]),
      baru_untuk: 'PENGAJU', BK: bkNama, dibuat: jam(lalu[lalu.length - 3], '12:05'), diperbarui: jam(lalu[lalu.length - 2], '07:31'), id_konseling: '' },
    { id: 'KSN-DEMO4', NIS: sC.NIS, dari: 'OT', id_user: 'USR-ortu' + sC.NIS, nama_pengaju: sC.nama_ortu, kategori: 'Pribadi', topik: 'Anak sering begadang bermain gim', preferensi: 'Telepon / WA', waktu_usul: '', status: 'Selesai', jadwal: '', tempat: '',
      percakapan: JSON.stringify([{ oleh: 'PENGAJU', nama: sC.nama_ortu, isi: 'Anak kami sering begadang bermain gim sehingga sering mengantuk di kelas. Mohon arahannya.', waktu: jam(lalu[lalu.length - 6], '20:10') },
        { oleh: 'BK', nama: bkNama, isi: 'Kami sarankan membuat kesepakatan jam layar bersama Ananda dan menyimpan ponsel di luar kamar setelah pukul 21.00. Kami juga akan memantau di sekolah.', waktu: jam(lalu[lalu.length - 5], '09:00') },
        { oleh: 'PENGAJU', nama: sC.nama_ortu, isi: 'Baik Bu, sudah kami coba dan mulai membaik. Terima kasih.', waktu: jam(lalu[lalu.length - 4], '19:45') },
        { oleh: 'SISTEM', nama: bkNama, isi: 'Konsultasi selesai.\nKesepakatan jam layar berjalan; pemantauan 2 pekan.', waktu: jam(lalu[lalu.length - 4], '20:00') }]),
      baru_untuk: '', BK: bkNama, dibuat: jam(lalu[lalu.length - 6], '20:10'), diperbarui: jam(lalu[lalu.length - 4], '20:00'), id_konseling: '' }
  ];
  D.Home_Visit = [
    { id: 'HV-DEMO1', NIS: sB.NIS, tanggal: lalu[lalu.length - 4], jam: '13:30', alamat: sB.alamat, tujuan: 'Menindaklanjuti ketidakhadiran tanpa keterangan 3 hari berturut-turut', petugas: bkNama, yang_ditemui: sB.nama_ortu, hubungan: 'Orang tua',
      hasil: 'Ananda membantu orang tua berjualan di pasar pada pagi hari sehingga terlambat dan beberapa kali tidak berangkat. Orang tua belum mengetahui ketidakhadiran tersebut.',
      kesepakatan: 'Orang tua memastikan Ananda berangkat sekolah setiap hari; membantu berjualan hanya pada hari libur.', tindak_lanjut: 'Pemantauan kehadiran harian selama 2 pekan bersama wali kelas.', dokumentasi: '', status: 'Selesai', dibuat_oleh: bkNama, diberitahu: 'Y' },
    { id: 'HV-DEMO2', NIS: sA.NIS, tanggal: CC.tambahHari(hari, 3), jam: '14:00', alamat: sA.alamat, tujuan: 'Silaturahmi dan pendampingan rencana pemilihan jurusan kelas XI', petugas: bkNama, yang_ditemui: '', hubungan: '', hasil: '', kesepakatan: '', tindak_lanjut: '', dokumentasi: '', status: 'Direncanakan', dibuat_oleh: bkNama, diberitahu: 'Y' }
  ];
  var BKT = ['Logika & matematika', 'Menulis & bahasa', 'Olahraga', 'Seni musik', 'Seni rupa & desain', 'Kepemimpinan & organisasi', 'Tahfidz & dakwah', 'Teknologi & komputer'];
  var MNT = ['Sains & teknologi', 'Sosial & ekonomi', 'Kesehatan', 'Bahasa & sastra', 'Bisnis & wirausaha', 'Agama Islam', 'Seni & kreatif'];
  var EKS = ['KIR', 'Tapak Suci', 'Hizbul Wathan', 'Futsal', 'Paduan suara', 'Tahfidz', 'IPM', 'Robotik'];
  var KUL = ['Kedokteran — UNPAD', 'Teknik Informatika — ITB', 'Pendidikan Matematika — UPI', 'Manajemen — UNSIL', 'Keperawatan — UMTAS', 'Hukum — UNPAD', 'Pendidikan Agama Islam — UIN Bandung', 'Akuntansi — Telkom University'];
  var JUR = ['IPA', 'IPS', 'IPA', 'Bahasa', 'IPS', 'Belum menentukan'], JAL = ['SNBP', 'SNBT', 'Seleksi Mandiri PTN', 'PTKIN / UIN', 'PTS'];
  D.Bakat_Minat = [{ id: 'BMT-DEMO1', NIS: sA.NIS, tanggal: lalu[lalu.length - 3], tahun_ajaran: ta, bakat: 'Logika & matematika, menulis', minat: 'Sains & teknologi', prestasi: 'Juara 2 OSN Matematika tingkat kabupaten', ekskul: 'KIR, Tapak Suci',
    mapel_unggul: 'Matematika, Bahasa Inggris', cita_cita: sA.cita_cita, rencana_jurusan: 'IPA', rencana_kuliah: 'Teknik Informatika — ITB', jalur_lanjut: 'SNBP', hasil_tes: 'Minat RIASEC: Investigative – Realistic',
    rekomendasi_bk: 'Direkomendasikan peminatan IPA. Perkuat Fisika melalui jadwal belajar terstruktur dan bimbingan sebaya.', status: 'Direkomendasikan', BK: bkNama, diperbarui: jam(lalu[lalu.length - 3], '10:00') }];
  SISWA.forEach(function (s, i) {
    if (i === 0 || i % 4 !== 1) return;
    var xii = /^xii/.test(s.kelas), rek = i % 3 !== 0;
    D.Bakat_Minat.push({ id: 'BMT-D' + ('00' + i).slice(-3), NIS: s.NIS, tanggal: lalu[i % lalu.length], tahun_ajaran: ta, bakat: BKT[i % BKT.length], minat: MNT[i % MNT.length], prestasi: i % 5 === 0 ? 'Juara lomba tingkat kabupaten' : '', ekskul: EKS[i % EKS.length],
      mapel_unggul: ['Matematika', 'Bahasa Indonesia', 'Biologi', 'Ekonomi', 'Bahasa Inggris', 'PAI'][i % 6], cita_cita: s.cita_cita, rencana_jurusan: xii ? '' : JUR[i % JUR.length], rencana_kuliah: KUL[i % KUL.length], jalur_lanjut: JAL[i % JAL.length],
      hasil_tes: rek ? ['Minat RIASEC: Investigative', 'Minat RIASEC: Social', 'Minat RIASEC: Enterprising', 'Minat RIASEC: Artistic'][i % 4] : '', rekomendasi_bk: rek ? 'Sesuai minat dan capaian akademik; lanjutkan pendampingan karier.' : '',
      status: rek ? 'Direkomendasikan' : 'Diisi Siswa', BK: rek ? bkNama : '', diperbarui: jam(lalu[i % lalu.length], '09:' + dua(i % 60)) });
  });
  var rm = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'], noBK = function (n, kode, t) { return ('00' + n).slice(-3) + '/BK-' + kode + '/SMA-MP/' + rm[+t.slice(5, 7) - 1] + '/' + t.slice(0, 4); };
  var tS1 = lalu[lalu.length - 6], tS2 = lalu[lalu.length - 4];
  D.Surat_BK = [
    { id: 'SBK-DEMO1', jenis: 'panggilan', nomor: noBK(1, 'PGL', tS1), NIS: sB.NIS, tanggal: tS1, perihal: 'Panggilan Orang Tua/Wali', dibuat_oleh: bkNama, dibuat: jam(tS1, '09:00'),
      data: JSON.stringify({ tanggal_hadir: lalu[lalu.length - 5], jam: '09:00', tempat: 'Ruang Bimbingan Konseling', keperluan: 'Membicarakan kehadiran dan perkembangan belajar Ananda', menghadap: bkNama }) },
    { id: 'SBK-DEMO2', jenis: 'ba-hv', nomor: noBK(2, 'BAHV', tS2), NIS: sB.NIS, tanggal: tS2, perihal: 'Berita Acara Home Visit', dibuat_oleh: bkNama, dibuat: jam(tS2, '15:00'), data: JSON.stringify({ id_hv: 'HV-DEMO1' }) }
  ];
  /* Anti-bullying (laporan anonim & non-anonim) */
  D.Laporan.push({ kode_tiket: 'TKT-CONTOH01', tanggal: lalu[lalu.length - 2] + ' 10:12:00', kategori: 'Siber (media sosial/chat)', kronologi: 'Ada grup chat kelas yang mengejek seorang teman dengan sebutan tidak pantas.', lokasi_kejadian: 'Grup WhatsApp', waktu_kejadian: lalu[lalu.length - 3], terlapor: '(dirahasiakan)', anonim: 'Y', id_pelapor_terenkripsi: '', bukti_id: '', tingkat: 'Sedang', status: 'Ditangani', penanggung_jawab: D.Pegawai[8].nama, diperbarui: lalu[lalu.length - 1] });
  D.Laporan.push({ kode_tiket: 'TKT-CONTOH02', tanggal: hari + ' 08:40:00', kategori: 'Verbal (ejekan/hinaan)', kronologi: 'Saya sering diejek saat jam istirahat di kantin.', lokasi_kejadian: 'Kantin', waktu_kejadian: hari, terlapor: 'Kakak kelas', anonim: 'N', id_pelapor_terenkripsi: CC.env.enkripsi('USR-siswa|' + SISWA[0].NIS), bukti_id: '', tingkat: '', status: 'Baru', penanggung_jawab: '', diperbarui: hari });
  D.Tindak_Lanjut.push({ id: idn('TL'), kode_tiket: 'TKT-CONTOH01', tanggal: lalu[lalu.length - 1], penanggung_jawab: D.Pegawai[8].nama, tindakan: 'Mediasi dengan pihak terkait & edukasi etika digital di kelas.', hasil: 'Grup chat dibersihkan, siswa meminta maaf.' });

  /* Kelas Belajar */
  [['G1', 'MTK', 'x-1', 'Matematika Seru Kelas X', 'Persamaan kuadrat'], ['G2', 'PAI', 'x-1', 'Kajian Akhlak Pelajar', 'Akhlak'], ['G4', 'FIS', 'xi-1', 'Fisika Gerak & Gaya', 'Hukum gerak Newton'], ['G8', 'INF', 'x-2', 'Dasar Pemrograman', 'Pemrograman komputer']].forEach(function (k, i) {
    var id = 'KB-' + (i + 1);
    D.Kelas_Belajar.push({ id: id, id_mapel: k[1], id_kelas: k[2], NIP_pengampu: NIP[k[0]], judul: k[3], deskripsi: 'Belajar mandiri berbasis video & dokumen ringkas.', cover_id: '', status: 'Terbit', dibuat: lalu[0] });
    var nEp = antara(3, 5);
    for (var e = 1; e <= nEp; e++) D.Episode.push({ id: id + '-E' + e, id_kelas_belajar: id, urutan: e, judul: 'Episode ' + e + ': ' + pilih(materi[k[1]] || ['Pengantar']), deskripsi: 'Simak video lalu kerjakan latihan singkat.', sumber: 'YouTube', id_video: 'M7lc1UVf-VE', durasi: antara(6, 18) + ':' + dua(antara(0, 59)), status: 'Terbit' });
    D.Materi_Dokumen.push({ id: id + '-D1', id_kelas_belajar: id, id_episode: '', judul: 'Bacaan pendamping: ' + k[4], jenis: 'Tautan', id_file: 'https://id.wikipedia.org/wiki/' + encodeURIComponent(k[4].replace(/ /g, '_')), nama_file: 'id.wikipedia.org', ukuran: '', mime: 'text/uri-list' });
    SISWA.filter(function (s) { return s.kelas === k[2]; }).forEach(function (s, j) {
      if (j % 2) return; var pr = {}, sel = 0; for (var e2 = 1; e2 <= nEp; e2++) { var v = acak() < 0.6 ? 100 : antara(0, 80); pr[id + '-E' + e2] = v; if (v >= 90) sel++; }
      D.Progres_Belajar.push({ id: s.NIS + '|' + id, NIS: s.NIS, id_kelas_belajar: id, progres: JSON.stringify(pr), selesai: sel, persen: Math.round(sel / nEp * 100), terakhir_akses: pilih(lalu) });
    });
  });
  /* Asesmen: ±5 penilaian per mapel × kelas sepanjang semester (PRNG terpisah agar data lain tetap) */
  var b2 = 777, ac = function () { b2 |= 0; b2 = b2 + 0x6D2B79F5 | 0; var t = Math.imul(b2 ^ b2 >>> 15, 1 | b2); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  var gauss = function () { return (ac() + ac() + ac() + ac() - 2) * 1.7; }, hariKerja = function (d) { while ([0, 6].indexOf(new Date(d + 'T00:00:00Z').getUTCDay()) >= 0) d = CC.tambahHari(d, -1); return d; };
  var mampu = {}, bakat = {}, laju = {};
  SISWA.forEach(function (s) { mampu[s.NIS] = Math.max(62, Math.min(92, 79 + gauss() * 5)); });
  var bakatS = function (nis, m) { var k = nis + m; if (bakat[k] == null) bakat[k] = gauss() * 4.5; return bakat[k]; }, lajuS = function (nis, m) { var k = nis + m; if (laju[k] == null) laju[k] = gauss() * 1.1; return laju[k]; };
  var s0 = SISWA[0].NIS; mampu[s0] = 82; bakat[s0 + 'MTK'] = 9; bakat[s0 + 'BIG'] = 6; bakat[s0 + 'FIS'] = -16; laju[s0 + 'FIS'] = -0.5; bakat[s0 + 'BIO'] = 2; laju[s0 + 'BIO'] = -3.2; laju[s0 + 'PAI'] = 2.4;
  var jadwalAsm = [[-104, 'Formatif'], [-80, 'Formatif'], [-58, 'Sumatif Tengah Semester'], [-33, 'Formatif'], [-9, 'Sumatif']];
  tugas.forEach(function (t) {
    t[2].forEach(function (k, ki) {
      var roster = SISWA.filter(function (s) { return s.kelas === k; }), daftarM = materi[t[1]] || ['Bab 1'];
      jadwalAsm.forEach(function (j, ji) {
        var tgl = hariKerja(CC.tambahHari(hari, j[0] + ((ki + t[1].length) % 4))), nilai = {}, tot = 0, c = 0;
        if (tgl < ta.slice(0, 4) + '-07-15') return;
        roster.forEach(function (s) {
          if (ac() < 0.03) return;                                                  // sesekali tidak ikut
          var v = Math.round(Math.max(45, Math.min(100, mampu[s.NIS] + bakatS(s.NIS, t[1]) + lajuS(s.NIS, t[1]) * (ji - 2) + gauss() * 3.2)));
          nilai[s.NIS] = v; tot += v; c++;
        });
        D.Asesmen_Nilai.push({ id: idn('ASM'), id_kelas: k, id_mapel: t[1], jenis: j[1], judul: (j[1] === 'Formatif' ? 'Latihan ' : 'Penilaian ') + daftarM[ji % daftarM.length], tanggal: tgl, NIP: NIP[t[0]], nilai: JSON.stringify(nilai), rata: c ? Math.round(tot / c * 10) / 10 : '', keterangan: '' });
      });
    });
  });
  /* Bank soal & Ujian CBT (guru Matematika — akun demo "guru") */
  D.Bank_Soal = []; D.Ujian_CBT = []; D.Jawaban_CBT = [];
  var bankMTK = [
    ['PG', 'Bentuk sederhana dari 2³ × 2⁴ adalah …', ['2⁷', '2¹²', '4⁷', '2¹', '8⁷'], 'A', 1, 'Mudah', 'Eksponen', 'Sifat a^m × a^n = a^(m+n), jadi 2³ × 2⁴ = 2⁷.'],
    ['PG', 'Nilai dari ²log 32 adalah …', ['4', '5', '6', '8', '16'], 'B', 1, 'Mudah', 'Logaritma', '2⁵ = 32 sehingga ²log 32 = 5.'],
    ['PG', 'Jika 3ˣ = 81, maka nilai x adalah …', ['2', '3', '4', '9', '27'], 'C', 1, 'Mudah', 'Eksponen', '81 = 3⁴, jadi x = 4.'],
    ['PG', 'Akar-akar persamaan x² − 5x + 6 = 0 adalah …', ['1 dan 6', '−2 dan −3', '2 dan 3', '−1 dan 6', '3 dan −2'], 'C', 1, 'Sedang', 'Persamaan Kuadrat', '(x − 2)(x − 3) = 0 → x = 2 atau x = 3.'],
    ['PG', 'Sumbu simetri grafik f(x) = x² − 4x + 1 adalah …', ['x = −2', 'x = 4', 'x = 2', 'x = 1', 'x = −4'], 'C', 1, 'Sedang', 'Fungsi Kuadrat', 'x = −b/2a = 4/2 = 2.'],
    ['PG', 'Nilai dari log 1000 adalah …', ['2', '3', '10', '100', '30'], 'B', 1, 'Mudah', 'Logaritma', '10³ = 1000.'],
    ['BS', 'Grafik fungsi f(x) = 2ˣ selalu berada di atas sumbu X.', [], 'B', 1, 'Sedang', 'Fungsi Eksponen', '2ˣ > 0 untuk semua x.'],
    ['BS', 'Persamaan x² + 4 = 0 memiliki dua akar real.', [], 'S', 1, 'Sedang', 'Persamaan Kuadrat', 'Diskriminan = −16 < 0, tidak ada akar real.'],
    ['PGK', 'Manakah yang merupakan fungsi kuadrat? (pilih semua yang benar)', ['f(x) = x² + 1', 'f(x) = 3x − 2', 'f(x) = −2x² + x', 'f(x) = 1/x', 'f(x) = (x − 1)²'], 'A,C,E', 2, 'Sukar', 'Fungsi Kuadrat', 'Fungsi kuadrat berpangkat tertinggi 2.'],
    ['IS', 'Nilai x yang memenuhi 2^(x+1) = 16 adalah …', [], '3|tiga', 1, 'Sedang', 'Eksponen', '16 = 2⁴ → x + 1 = 4 → x = 3.'],
    ['IS', 'Diskriminan dari x² − 6x + 9 adalah …', [], '0|nol', 1, 'Sukar', 'Persamaan Kuadrat', 'D = b² − 4ac = 36 − 36 = 0.'],
    ['ES', 'Jelaskan langkah-langkah menyelesaikan x² − 7x + 10 = 0 dengan cara pemfaktoran!', [], 'Faktorkan menjadi (x − 2)(x − 5) = 0 sehingga x = 2 atau x = 5. Skor penuh bila langkah dan hasil benar.', 4, 'Sedang', 'Persamaan Kuadrat', '']
  ];
  bankMTK.forEach(function (q, i) { D.Bank_Soal.push({ id: 'SOL-MTK' + dua(i + 1), NIP: NIP.G1, id_mapel: 'MTK', tingkat: 'X', topik: q[6], tipe: q[0], pertanyaan: q[1], opsi: JSON.stringify(q[2]), kunci: q[3], bobot: q[4], kesulitan: q[5], pembahasan: q[7], gambar_id: '', bagi: 'Y', dibuat: CC.tambahHari(hari, -30) + ' 09:' + dua(i) + ':00' }); });
  [['PG', 'Kata "honest" paling dekat artinya dengan …', ['jujur', 'rajin', 'sabar', 'ramah'], 'A', 1, 'Mudah', 'Vocabulary'], ['IS', 'Bentuk lampau (past tense) dari "go" adalah …', [], 'went', 1, 'Sedang', 'Grammar']].forEach(function (q, i) {
    D.Bank_Soal.push({ id: 'SOL-BIG' + dua(i + 1), NIP: NIP.G3, id_mapel: 'BIG', tingkat: 'X', topik: q[6], tipe: q[0], pertanyaan: q[1], opsi: JSON.stringify(q[2]), kunci: q[3], bobot: q[4], kesulitan: q[5], pembahasan: '', gambar_id: '', bagi: 'N', dibuat: CC.tambahHari(hari, -20) + ' 10:00:00' });
  });
  var ujian = [
    { id: 'CBT-DEMO1', judul: 'Kuis Eksponen & Logaritma', soal: [1, 2, 3, 6, 7, 10], jenis: 'Formatif', mulai: lalu[3] + ' 07:00', selesai: lalu[3] + ' 15:00', durasi: 30, status: 'Selesai', tampil: 'Y', isi: 1, terbit: true },
    { id: 'CBT-DEMO2', judul: 'Penilaian Harian: Persamaan & Fungsi Kuadrat', soal: [4, 5, 8, 9, 11, 12], jenis: 'Formatif', mulai: hari + ' 00:00', selesai: CC.tambahHari(hari, 6) + ' 23:59', durasi: 45, status: 'Terbit', tampil: 'Y', isi: 0.5, petunjuk: 'Baca setiap soal dengan teliti. Jawaban tersimpan otomatis. Soal uraian dinilai guru.' },
    { id: 'CBT-DEMO3', judul: 'Simulasi Sumatif Akhir Semester', soal: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], jenis: 'Sumatif Akhir Semester', mulai: CC.tambahHari(hari, 8) + ' 07:30', selesai: CC.tambahHari(hari, 8) + ' 12:00', durasi: 90, status: 'Draf', tampil: 'N', isi: 0, token: 'MTK10' }
  ];
  var barisCbt = 2;
  ujian.forEach(function (u) {
    var ids = u.soal.map(function (n) { return 'SOL-MTK' + dua(n); }), soalU = ids.map(function (id) { return D.Bank_Soal.filter(function (x) { return x.id === id; })[0]; }), rk = {};
    if (u.isi) ['x-1', 'x-2'].forEach(function (k) {
      SISWA.filter(function (s) { return s.kelas === k; }).forEach(function (s, si) {
        if (u.id === 'CBT-DEMO2' && (s.NIS === s0 || ac() > u.isi)) return;   // akun demo siswa belum mengerjakan ujian yang sedang berlangsung
        var jw = {}, pk = (mampu[s.NIS] - 50) / 50;
        soalU.forEach(function (q) {
          var p = Math.max(0.08, Math.min(0.97, pk + (q.kesulitan === 'Mudah' ? 0.2 : q.kesulitan === 'Sukar' ? -0.25 : 0))), benar = ac() < p, op = JSON.parse(q.opsi);
          if (q.tipe === 'PG') { var salahL = CC.HURUF.slice(0, op.length).split('').filter(function (h) { return h !== q.kunci; }); jw[q.id] = benar ? q.kunci : salahL[ac() < 0.5 ? 0 : Math.floor(ac() * salahL.length)]; }
          else if (q.tipe === 'BS') jw[q.id] = benar ? q.kunci : (q.kunci === 'B' ? 'S' : 'B');
          else if (q.tipe === 'PGK') jw[q.id] = benar ? q.kunci.split(',') : ac() < 0.5 ? ['A', 'C'] : ['A', 'B', 'E'];
          else if (q.tipe === 'IS') jw[q.id] = benar ? q.kunci.split('|')[0] : String(Math.floor(ac() * 9) + 1);
          else if (q.tipe === 'ES') jw[q.id] = benar ? 'Difaktorkan menjadi (x − 2)(x − 5) = 0, jadi x = 2 atau x = 5.' : 'x = 7 dan x = 10';
        });
        var tetap = {}; if (u.id === 'CBT-DEMO1' || si % 3) soalU.forEach(function (q) { if (q.tipe === 'ES') tetap[q.id] = /2 atau x = 5/.test(jw[q.id]) ? q.bobot : 1; });
        var h = CC.hitungNilai(soalU, jw, tetap), m0 = u.mulai.slice(0, 11) + dua(7 + si % 5) + ':' + dua(5 + si % 50);
        if (u.id === 'CBT-DEMO2') m0 = hari + ' 07:' + dua(si % 50);
        D.Jawaban_CBT.push({ id: 'JWB-' + u.id.slice(-1) + s.NIS, id_ujian: u.id, NIS: s.NIS, kelas: k, mulai: m0 + ':00', selesai: m0.slice(0, 14) + dua(Math.min(59, +m0.slice(14, 16) + 9 + si % 14)) + ':00', jawaban: JSON.stringify(jw), skor: JSON.stringify(h.skor), nilai: h.nilai, status: h.tunda ? 'Perlu Dinilai' : 'Selesai', pelanggaran: si % 9 === 4 ? 2 : 0, catatan: '', diperbarui: m0 + ':00' });
        rk[s.NIS] = [h.nilai, h.tunda ? 'E' : 'S', barisCbt++, si % 9 === 4 ? 2 : 0];
      });
    });
    var row = { id: u.id, judul: u.judul, id_mapel: 'MTK', kelas: 'x-1,x-2', NIP: NIP.G1, jenis: u.jenis, mulai: u.mulai, selesai: u.selesai, durasi: u.durasi, soal: JSON.stringify(ids), acak_soal: 'Y', acak_opsi: 'Y', token: u.token || '', tampil_nilai: u.tampil, kkm: 75, petunjuk: u.petunjuk || '', status: u.status, id_asesmen: '', ringkas: JSON.stringify(rk), dibuat: CC.tambahHari(hari, -10) + ' 08:00:00',
      anti_curang: 'Y', layar_penuh: u.id === 'CBT-DEMO1' ? 'N' : 'Y', batas_langgar: 3, tindakan_langgar: u.id === 'CBT-DEMO1' ? 'Catat' : 'Kunci' };
    if (u.terbit) {
      var map = {}; ['x-1', 'x-2'].forEach(function (k) { var n = {}, a = []; SISWA.forEach(function (s) { if (s.kelas === k && rk[s.NIS]) { n[s.NIS] = rk[s.NIS][0]; a.push(rk[s.NIS][0]); } }); var id = idn('ASM'); map[k] = id; D.Asesmen_Nilai.push({ id: id, id_kelas: k, id_mapel: 'MTK', jenis: u.jenis, judul: 'CBT · ' + u.judul, tanggal: u.mulai.slice(0, 10), NIP: NIP.G1, nilai: JSON.stringify(n), rata: CC.rata(a), keterangan: 'Otomatis dari Ujian CBT ' + u.id }); });
      row.id_asesmen = JSON.stringify(map);
    }
    D.Ujian_CBT.push(row);
  });
  /* Tugas Kelas Belajar (v1.5) — deterministik, tidak memakai PRNG utama */
  (function () {
    var sx = SISWA.filter(function (s) { return s.kelas === 'x-1'; }), guru = D.Pegawai.filter(function (x) { return x.NIP === NIP.G1; })[0];
    var kemarin = lalu[lalu.length - 1], t1m = CC.tambahHari(hari, -9) + ' 07:00', t1t = CC.tambahHari(hari, -5) + ' 21:00';
    var t1 = { id: 'TGS-DEMO1', id_kelas_belajar: 'KB-1', id_kelas: 'x-1', id_mapel: 'MTK', NIP: NIP.G1, judul: 'Latihan Persamaan Kuadrat', instruksi: 'Kerjakan 5 soal persamaan kuadrat pada lembar kerja.\nTuliskan langkah pemfaktoran dengan rapi, lalu foto/unggah jawaban Anda.', lampiran_url: 'https://id.wikipedia.org/wiki/Persamaan_kuadrat', lampiran_id: '', lampiran_nama: '', mulai: t1m, tenggat: t1t, boleh_terlambat: 'N', jenis: 'Formatif', sumber: 'Hadir', id_izin: '', status: 'Terbit', id_asesmen: 'NIL-TGS01', dibuat: t1m };
    var nilai1 = {}, arr1 = [];
    sx.forEach(function (s, j) {
      if (j % 7 === 6) return;
      var n = 68 + (j * 11) % 31, tl = j % 5 === 3, kp = tl ? CC.tambahHari(hari, -5) + ' 21:4' + (j % 10) : CC.tambahHari(hari, -6 - j % 2) + ' ' + dua(15 + j % 6) + ':' + dua(j * 7 % 60);
      nilai1[s.NIS] = n; arr1.push(n);
      D.Jawaban_Tugas.push({ id: t1.id + '|' + s.NIS, id_tugas: t1.id, NIS: s.NIS, jawaban: '1) x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 atau x = 3.\n2) x² + x − 12 = 0 → (x + 4)(x − 3) = 0.', tautan: '', berkas_id: '', nama_berkas: '', dikumpul: kp, terlambat: tl ? 'Y' : 'N', nilai: n, komentar: n >= 90 ? 'Sangat baik, langkahnya runtut.' : n < 75 ? 'Perhatikan tanda saat memfaktorkan.' : 'Baik.', dinilai_oleh: guru.nama, dinilai_pada: CC.tambahHari(hari, -4) + ' 13:00', status: 'Dinilai' });
    });
    D.Tugas_KB.push(t1);
    D.Asesmen_Nilai.push({ id: 'NIL-TGS01', id_kelas: 'x-1', id_mapel: 'MTK', jenis: 'Formatif', judul: 'Tugas · ' + t1.judul, tanggal: t1t.slice(0, 10), NIP: NIP.G1, nilai: JSON.stringify(nilai1), rata: CC.rata(arr1), keterangan: 'Otomatis dari Tugas Kelas Belajar ' + t1.id });
    var t2m = CC.tambahHari(hari, -1) + ' 07:00';
    D.Tugas_KB.push({ id: 'TGS-DEMO2', id_kelas_belajar: 'KB-1', id_kelas: 'x-1', id_mapel: 'MTK', NIP: NIP.G1, judul: 'Proyek Mini: Grafik Fungsi Kuadrat', instruksi: 'Gambarlah grafik y = x² − 4x + 3 di kertas berpetak atau GeoGebra.\nTentukan titik potong sumbu-x, sumbu-y, sumbu simetri, dan titik puncak.\nKirim foto/berkas atau tautan GeoGebra Anda.', lampiran_url: 'https://www.geogebra.org/graphing', lampiran_id: '', lampiran_nama: '', mulai: t2m, tenggat: CC.tambahHari(hari, 3) + ' 21:00', boleh_terlambat: 'Y', jenis: 'Proyek', sumber: 'Hadir', id_izin: '', status: 'Terbit', id_asesmen: '', dibuat: t2m });
    sx.forEach(function (s, j) {
      if (j === 0 || j % 3 !== 1) return;
      D.Jawaban_Tugas.push({ id: 'TGS-DEMO2|' + s.NIS, id_tugas: 'TGS-DEMO2', NIS: s.NIS, jawaban: 'Titik potong sumbu-x (1, 0) dan (3, 0); sumbu-y (0, 3); sumbu simetri x = 2; puncak (2, −1).', tautan: j % 2 ? 'https://www.geogebra.org/calculator' : '', berkas_id: '', nama_berkas: '', dikumpul: t2m.slice(0, 11) + dua(13 + j % 8) + ':' + dua(j * 7 % 60), terlambat: 'N', nilai: '', komentar: j === 4 ? 'Titik puncak belum tepat, coba periksa lagi.' : '', dinilai_oleh: '', dinilai_pada: '', status: j === 4 ? 'Dikembalikan' : 'Dikumpulkan' });
    });
    var izin = D.Presensi_Pegawai.filter(function (r) { return r.NIP === NIP.G1 && r.tanggal === kemarin; })[0], idIzin = '';
    if (izin) { idIzin = izin.id; Object.assign(izin, { jam_masuk: '', jam_pulang: '', status: 'Dinas', metode: 'Surat', jenis_izin: 'Dinas Luar / Tugas Sekolah', keterangan: 'Workshop MGMP Matematika', kelas_ditinggal: 'X-1', tugas_link: '', lat_masuk: '', lng_masuk: '', jarak_m: '', akurasi_m: '', id_lokasi: '', anomali: '' }); }
    D.Tugas_KB.push({ id: 'TGS-DEMO3', id_kelas_belajar: 'KB-1', id_kelas: 'x-1', id_mapel: 'MTK', NIP: NIP.G1, judul: 'Tugas Mandiri (Titip Kelas): Soal Diskriminan', instruksi: 'Bapak/Ibu guru sedang dinas luar. Kerjakan secara mandiri:\nTentukan jenis akar dari 5 persamaan berikut menggunakan diskriminan (D = b² − 4ac).\nKetua kelas mengumpulkan daftar hadir ke guru piket.', lampiran_url: '', lampiran_id: '', lampiran_nama: '', mulai: kemarin + ' 07:00', tenggat: CC.tambahHari(hari, 2) + ' 21:00', boleh_terlambat: 'N', jenis: 'Formatif', sumber: 'Titip', id_izin: idIzin, status: 'Terbit', id_asesmen: '', dibuat: kemarin + ' 06:15' });
    sx.forEach(function (s, j) {
      if (j === 0 || j % 4 !== 2) return;
      D.Jawaban_Tugas.push({ id: 'TGS-DEMO3|' + s.NIS, id_tugas: 'TGS-DEMO3', NIS: s.NIS, jawaban: '1) D > 0, dua akar real berbeda. 2) D = 0, akar kembar. 3) D < 0, akar tidak real.', tautan: '', berkas_id: '', nama_berkas: '', dikumpul: kemarin + ' ' + dua(9 + j % 5) + ':' + dua(j * 3 % 60), terlambat: 'N', nilai: '', komentar: '', dinilai_oleh: '', dinilai_pada: '', status: 'Dikumpulkan' });
    });
  })();
  /* E-Kinerja: SKP, Inovasi, Kendali Mutu */
  var per = hari.slice(0, 4) + '-S' + (+hari.slice(5, 7) >= 7 ? 1 : 2);
  ['G1', 'G2', 'G3', 'G4', 'G5', 'TU1'].forEach(function (g, i) {
    var st = ['Valid', 'Diajukan', 'Draft', 'Dinilai', 'Diajukan', 'Ditolak'][i];
    D.SKP.push({ id: idn('SKP'), NIP: NIP[g], periode: per, indikator: pilih(CC.INDIKATOR_SKP[g === 'TU1' ? 'TU' : 'Guru'].slice(0, 3)), uraian: 'Target terpenuhi sesuai kalender akademik.', target: '100%', realisasi: antara(80, 100) + '%', bukti_id: '', nilai: st === 'Valid' || st === 'Dinilai' ? antara(80, 95) : '', status: st, penilai: st === 'Valid' ? D.Pegawai[0].nama : '', catatan: st === 'Ditolak' ? 'Lengkapi bukti dukung.' : '', diperbarui: pilih(lalu) });
  });
  /* SKP per indikator untuk kurva capaian (generator acak terpisah agar data contoh lain tidak bergeser) */
  var benih3 = 515151, acak3 = function () { benih3 |= 0; benih3 = benih3 + 0x6D2B79F5 | 0; var t = Math.imul(benih3 ^ benih3 >>> 15, 1 | benih3); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  var URAIAN_SKP = {
    'Menyusun perangkat pembelajaran': 'Modul ajar, ATP, prota & promes semester berjalan.', 'Melaksanakan pembelajaran': 'Tatap muka sesuai jadwal dengan jurnal KBM lengkap.',
    'Melaksanakan penilaian': 'Asesmen formatif & sumatif beserta analisis hasil.', 'Membimbing kegiatan ekstrakurikuler': 'Pembinaan ekskul mingguan & persiapan lomba.',
    'Pengembangan keprofesian berkelanjutan': 'Mengikuti diklat/MGMP dan menyusun karya inovatif.', 'Tugas tambahan': 'Wali kelas / pembina organisasi siswa.',
    'Administrasi persuratan & kearsipan': 'Agenda surat masuk/keluar & arsip digital.', 'Administrasi kepegawaian': 'Pemutakhiran data guru & tendik, SK, dan DUK.',
    'Administrasi keuangan': 'Pembukuan, SPJ, dan laporan keuangan bulanan.', 'Administrasi kesiswaan & Dapodik': 'Validasi Dapodik, mutasi & buku induk siswa.',
    'Pengelolaan sarana prasarana': 'Inventaris barang & jadwal pemeliharaan.', 'Layanan umum & humas': 'Layanan tamu, informasi publik, dan media sosial sekolah.'
  };
  D.Pegawai.forEach(function (pg) {
    if (pg.kategori === 'Pimpinan') return;
    var g = CC.grupPegawai(pg), rajin = 0.3 + acak3() * 0.65;
    CC.INDIKATOR_SKP[g].forEach(function (ind) {
      if (D.SKP.some(function (r) { return r.NIP === pg.NIP && r.indikator === ind; })) return;
      if (acak3() > rajin + 0.12) return;                                               // belum dikerjakan
      var q = acak3(), st = q < rajin * 0.7 ? 'Valid' : q < rajin * 0.85 ? 'Dinilai' : q < 0.82 ? 'Diajukan' : q < 0.93 ? 'Draft' : 'Ditolak';
      D.SKP.push({ id: idn('SKP'), NIP: pg.NIP, periode: per, indikator: ind, uraian: URAIAN_SKP[ind] || 'Sesuai rencana kerja.', target: '100%', realisasi: (75 + Math.floor(acak3() * 26)) + '%', bukti_id: '',
        nilai: st === 'Valid' || st === 'Dinilai' ? 78 + Math.floor(acak3() * 19) : '', status: st, penilai: st === 'Valid' || st === 'Dinilai' ? D.Pegawai[0].nama : '', catatan: st === 'Ditolak' ? 'Lengkapi bukti dukung.' : '', diperbarui: lalu[Math.floor(acak3() * lalu.length)] });
    });
  });
  /* Tadarus guru & tendik (Mushaf Digital): 25 hari terakhir, tiap orang melanjutkan bacaannya */
  var benih4 = 404040, acak4 = function () { benih4 |= 0; benih4 = benih4 + 0x6D2B79F5 | 0; var t = Math.imul(benih4 ^ benih4 >>> 15, 1 | benih4); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  D.Pegawai.forEach(function (pg, pi) {
    var rajin = pi === 9 ? 0.15 : 0.35 + acak4() * 0.6, s = 1 + Math.floor(acak4() * 60), a = 1;
    for (var dd = 25; dd >= 0; dd--) {
      if (dd === 0 && (pi === 2 || pi === 13 || pi === 9 || acak4() > 0.6)) continue;     // akun demo guru & TU belum tadarus hari ini
      if (dd > 0 && acak4() > rajin) continue;
      var n = 5 + Math.floor(acak4() * 30), jml = CC.QURAN_JML[s - 1], z = Math.min(jml, a + n - 1), tg = CC.tambahHari(hari, -dd);
      D.Tadarus.push({ id: idn('TDR'), tanggal: tg, NIP: pg.NIP, surah: s, nama_surah: CC.QURAN_NAMA[s - 1], dari: a, sampai: z, jumlah: z - a + 1, mode: acak4() < 0.15 ? 'Murojaah' : 'Tilawah', waktu: tg + 'T0' + (5 + Math.floor(acak4() * 4)) + ':1' + Math.floor(acak4() * 6) + ':00+07:00' });
      if (z >= jml) { s = s % 114 + 1; a = 1; } else a = z + 1;
    }
  });
  [['G8', 'Media Kuis Interaktif berbasis QR', 'Media Pembelajaran', 'Valid'], ['G9', 'Program Tahfidz Pagi 10 Menit', 'Program Sekolah', 'Diajukan'], ['G4', 'Praktikum Virtual Gerak Parabola', 'Metode Pembelajaran', 'Dinilai']].forEach(function (x) {
    D.Inovasi.push({ id: idn('INV'), NIP: NIP[x[0]], judul: x[1], kategori: x[2], uraian: 'Inovasi untuk meningkatkan keterlibatan siswa.', bukti_id: '', tautan: '', nilai: x[3] === 'Diajukan' ? '' : antara(82, 96), status: x[3], penilai: x[3] === 'Diajukan' ? '' : D.Pegawai[0].nama, catatan: '', tanggal: pilih(lalu) });
  });
  ['G1', 'G2', 'G3'].forEach(function (g) { CC.ASPEK_MUTU.forEach(function (a) { D.Kendali_Mutu.push({ id: idn('KMT'), NIP: NIP[g], periode: per, aspek: a, skor: antara(75, 96), catatan: '', supervisor: D.Pegawai[1].nama, tanggal: pilih(lalu) }); }); });
  /* Pengumuman & BerkasKu */
  [['PGM-1', 'Penilaian Sumatif Akhir Semester', 'PSAS dilaksanakan sesuai jadwal. Siswa wajib hadir 15 menit sebelum ujian dan membawa kartu QR.', 'SEMUA', 'Akademik', 'Sangat Penting', 1, -6, 14],
    ['PGM-2', 'Rapat Dinas Bulanan', 'Rapat dinas seluruh guru & tendik, Jumat pukul 13.30 di ruang rapat.', 'GURU', 'Non-akademik', 'Biasa', 0, -1, 7],
    ['PGM-3', 'Batas Akhir Input Nilai Rapor', 'Nilai sumatif dan deskripsi capaian semua mapel wajib masuk aplikasi paling lambat Rabu pukul 15.00 agar rapor dapat dicetak tepat waktu.', 'GURU', 'Akademik', 'Sangat Penting', 1, 0, 3],
    ['PGM-4', 'Pengumpulan Proyek P5 Kelas X', 'Laporan proyek P5 dikumpulkan ke wali kelas paling lambat Kamis. Format laporan dapat diunduh di Kelas Belajar.', 'SISWA', 'Akademik', 'Penting', 1, -2, 4],
    ['PGM-5', 'Class Meeting & Lomba Antarkelas', 'Class meeting digelar setelah PSAS: futsal, tarik tambang, cerdas cermat, dan lomba kebersihan kelas. Daftarkan tim ke OSIS.', 'SISWA', 'Non-akademik', 'Biasa', 4, -3, 12],
    ['PGM-6', 'Jumat Bersih & Infak Bersama', 'Jumat pagi seluruh warga sekolah mengikuti kerja bakti dan infak bersama untuk perbaikan musala.', 'SEMUA', 'Non-akademik', 'Penting', 0, -1, 5],
    ['PGM-7', 'Draf: Jadwal Libur Semester', 'Libur semester ganjil dimulai sesuai kalender pendidikan. (Masih draf — menunggu SK Dinas.)', 'SEMUA', 'Non-akademik', 'Biasa', 0, 0, 30, 'Draf']].forEach(function (x) {
    D.Pengumuman.push({ id: x[0], judul: x[1], isi: x[2], sasaran: x[3], jenis: x[4], sifat: x[5], penting: x[5] === 'Biasa' ? 'TIDAK' : 'YA', status: x[9] || 'Terbit', oleh: D.Pegawai[x[6]].nama, tanggal: CC.tambahHari(hari, x[7]), sampai: CC.tambahHari(hari, x[8]) });
  });
  [['SK Pembagian Tugas Mengajar', 'SK'], ['Dokumen KTSP ' + ta, 'Akreditasi'], ['Surat Undangan Rapat Komite', 'Surat Keluar']].forEach(function (b, i) {
    D.BerkasKu.push({ id: 'BRK-' + (i + 1), judul: b[0], kategori: b[1], tahun_ajaran: ta, nomor: (i + 1) + '/SMA-MP/' + hari.slice(0, 4), tanggal: pilih(lalu), id_file: '', nama_file: '', ukuran: '', mime: '', akreditasi: b[1] === 'Akreditasi' ? 'YA' : '', oleh: D.Pegawai[13].NIP, keterangan: '', dibuat: pilih(lalu),
      ruang: b[1] === 'Surat Keluar' ? 'TU' : 'Sekolah', tautan: 'https://drive.google.com/file/d/contoh-berkas-' + (i + 1) + '/view', bagikan: '' });
  });
  [['Modul Ajar Matematika Bab Persamaan Kuadrat', 'Perangkat Ajar', 'G1', 'YA', 'https://docs.google.com/document/d/contoh-modul-ajar-mtk/edit'], ['Sertifikat Pelatihan Kurikulum Merdeka', 'Sertifikat & Diklat', 'G1', '', 'https://drive.google.com/file/d/contoh-sertifikat-guru/view'],
    ['Template RPP / Modul Ajar Sekolah', 'Perangkat Ajar', 'G2', 'YA', 'https://docs.google.com/document/d/contoh-template-modul/edit'], ['Daftar Nilai Fisika Semester Ganjil', 'Penilaian', 'G4', '', 'https://docs.google.com/spreadsheets/d/contoh-nilai-fisika/edit'],
    ['Rekap Data Kepegawaian ' + ta, 'Kepegawaian', '', '', 'https://docs.google.com/spreadsheets/d/contoh-kepegawaian/edit'], ['Arsip Surat Masuk Dinas Pendidikan', 'Surat Masuk', '', '', 'https://drive.google.com/drive/folders/contoh-surat-masuk'],
    ['Profil Sekolah & Izin Operasional', 'Profil & Legalitas', 'KS', '', 'https://drive.google.com/file/d/contoh-profil-sekolah/view']].forEach(function (b, i) {
    var ru = b[1] === 'Kepegawaian' || b[1] === 'Surat Masuk' ? 'TU' : b[2] === 'KS' ? 'Sekolah' : 'Guru', nip = b[2] === 'KS' ? D.Pegawai[0].NIP : b[2] ? NIP[b[2]] : D.Pegawai[13].NIP;
    D.BerkasKu.push({ id: 'BRK-' + (i + 4), judul: b[0], kategori: b[1], tahun_ajaran: ta, nomor: '', tanggal: lalu[(i * 3) % lalu.length], id_file: '', nama_file: '', ukuran: '', mime: '', akreditasi: '', oleh: nip, keterangan: '', dibuat: lalu[(i * 3) % lalu.length] + ' 10:0' + i + ':00', ruang: ru, tautan: b[4], bagikan: b[3] });
  });
  /* Infak: Juli s/d bulan ini */
  var label = CC.CONFIG_BAWAAN.INFAK_LABEL[0], nom = +CC.CONFIG_BAWAAN.INFAK_NOMINAL[0], bln = [], th0 = +ta.slice(0, 4), b0 = th0 * 12 + 6, bNow = +hari.slice(0, 4) * 12 + (+hari.slice(5, 7) - 1);
  for (var b = b0; b <= Math.max(b0, bNow); b++) bln.push(Math.floor(b / 12) + '-' + dua(b % 12 + 1));
  D.Potongan_Tagihan.push({ id: 'POT-1', NIS: SISWA[5].NIS, tipe: 'Persen', nilai: 50, berlaku: 'Bulanan', mulai: bln[0], sampai: '', alasan: 'Beasiswa yatim', aktif: 'YA', oleh: D.Pegawai[13].nama, dibuat: bln[0] + '-01' });
  var kw = 0;
  SISWA.forEach(function (s, i) {
    var lunasSampai = i % 7 === 0 ? bln.length - 3 : i % 5 === 0 ? bln.length - 2 : bln.length - 1, grup = '';
    bln.forEach(function (p, k) {
      var pot = s.NIS === SISWA[5].NIS ? nom / 2 : 0, jml = nom - pot, jt = p + '-' + dua(+CC.CONFIG_BAWAAN.INFAK_JATUH_TEMPO[0]), lunas = k < lunasSampai;
      var st = lunas ? 'Lunas' : jt < hari ? 'Terlambat' : 'Belum Bayar', id = idn('TGH');
      if (!lunas && i === 1 && k === bln.length - 1) st = 'Menunggu Verifikasi';
      D.Tagihan.push({ id: id, NIS: s.NIS, jenis: 'Bulanan', periode: p, kode_tagihan: p, nama_tagihan: label + ' ' + CC.bulanLabel(p), jumlah_asal: nom, potongan: pot, jumlah: jml, alasan_potongan: pot ? 'Beasiswa yatim' : '', status: st, tanggal_terbit: p + '-01', jatuh_tempo: jt, tanggal_lunas: lunas ? CC.tambahHari(jt, -antara(1, 8)) : '', diterbitkan_oleh: D.Pegawai[14].nama, keterangan: '' });
      if (lunas || st === 'Menunggu Verifikasi') {
        var pid = idn('PBY'), baru = st === 'Menunggu Verifikasi';
        if (k % 3 === 0 || baru) { grup = pid; if (!baru) kw++; }
        D.Pembayaran.push({ id: pid, id_tagihan: id, NIS: s.NIS, jumlah: jml, metode: acak() < 0.7 ? 'Transfer' : 'Tunai', no_referensi: '', bukti_id: '', status: baru ? 'Menunggu' : 'Terverifikasi', tanggal_bayar: CC.tambahHari(jt, -antara(1, 8)), pembayar: s.nama_ortu,
          diverifikasi_oleh: baru ? '' : D.Pegawai[14].nama, diverifikasi_pada: baru ? '' : CC.tambahHari(jt, -1) + ' 10:00:00', catatan: '', grup_bayar: grup, no_kwitansi: baru ? '' : 'KW-' + p.slice(0, 4) + '-' + ('00000' + kw).slice(-6), lebih: '' });
      }
    });
  });
  /* v1.6 Jenis pembayaran (katalog) + transaksi pembelian contoh */
  var UK = 'S, M, L, XL, XXL', thn = hari.slice(0, 4);
  [['Seragam Putih Abu-abu', 'Seragam', 185000, 'stel', UK], ['Seragam Batik Muhammadiyah', 'Seragam', 150000, 'stel', UK], ['Seragam Olahraga', 'Seragam', 135000, 'stel', UK],
   ['Seragam Pramuka', 'Seragam', 160000, 'stel', UK, 'TIDAK'], ['Jilbab Sekolah', 'Atribut Sekolah', 45000, 'pcs', 'Putih, Abu-abu, Cokelat'], ['Atribut Lengkap (badge, lokasi, logo)', 'Atribut Sekolah', 35000, 'paket', ''],
   ['Dasi & Ikat Pinggang', 'Atribut Sekolah', 40000, 'paket', ''], ['Buku Al-Islam & Kemuhammadiyahan', 'Buku & LKS', 65000, 'buku', 'Kelas X, Kelas XI, Kelas XII'], ['LKS Satu Semester (paket)', 'Buku & LKS', 120000, 'paket', 'Kelas X, Kelas XI, Kelas XII'],
   ['Kartu Pelajar Pengganti', 'Administrasi', 20000, 'pcs', ''], ['Iuran Study Tour', 'Kegiatan', 450000, 'orang', '', 'YA', 'Iuran']].forEach(function (j, i) {
    D.Jenis_Pembayaran = D.Jenis_Pembayaran || [];
    D.Jenis_Pembayaran.push({ id: 'JBY-' + dua(i + 1), nama: j[0], kategori: j[1], sifat: j[6] || 'Pembelian', nominal: j[2], satuan: j[3], varian: j[4], aktif: j[5] || 'YA', urut: i + 1, keterangan: '', oleh: D.Pegawai[13].nama, dibuat: lalu[0] + ' 08:00:00' });
  });
  var nBeli = 0, beli = function (s, jid, qty, varian, status, metode) {
    var j = D.Jenis_Pembayaran.filter(function (x) { return x.id === jid; })[0], id = idn('TGH'), jml = j.nominal * qty, tg = lalu[(nBeli * 2) % lalu.length]; nBeli++;
    D.Tagihan.push({ id: id, NIS: s.NIS, jenis: 'Sekali', periode: '', kode_tagihan: 'BL-' + thn + '-' + ('00000' + nBeli).slice(-6), nama_tagihan: j.nama + (varian ? ' (' + varian + ')' : '') + (qty > 1 ? ' × ' + qty + ' ' + j.satuan : ''), jumlah_asal: jml, potongan: 0, jumlah: jml, alasan_potongan: '',
      status: status, tanggal_terbit: tg, jatuh_tempo: CC.tambahHari(tg, 7), tanggal_lunas: status === 'Lunas' ? tg : '', diterbitkan_oleh: (metode === 'Tunai' ? D.Pegawai[14].nama : s.nama_ortu) + ' · Pembayaran Mandiri', keterangan: j.kategori, id_jenis: j.id, qty: qty });
    if (status === 'Lunas' || status === 'Menunggu Verifikasi') {
      var pid = idn('PBY'), ok = status === 'Lunas'; if (ok) kw++;
      D.Pembayaran.push({ id: pid, id_tagihan: id, NIS: s.NIS, jumlah: jml, metode: metode, no_referensi: metode === 'Transfer' ? 'TRF' + antara(100000, 999999) : '', bukti_id: '', status: ok ? 'Terverifikasi' : 'Menunggu', tanggal_bayar: tg, pembayar: s.nama_ortu,
        diverifikasi_oleh: ok ? D.Pegawai[14].nama : '', diverifikasi_pada: ok ? tg + ' 11:00:00' : '', catatan: ok && metode === 'Transfer' ? 'Dana sudah masuk rekening sekolah.' : '', grup_bayar: pid, no_kwitansi: ok ? 'KW-' + thn + '-' + ('00000' + kw).slice(-6) : '', lebih: '' });
    }
  };
  beli(SISWA[0], 'JBY-02', 1, 'L', 'Lunas', 'Tunai'); beli(SISWA[0], 'JBY-05', 2, 'Putih', 'Lunas', 'Tunai'); beli(SISWA[3], 'JBY-01', 1, 'M', 'Lunas', 'Transfer'); beli(SISWA[8], 'JBY-09', 1, 'Kelas X', 'Lunas', 'Tunai');
  beli(SISWA[2], 'JBY-03', 1, 'XL', 'Menunggu Verifikasi', 'Transfer'); beli(SISWA[0], 'JBY-11', 1, '', 'Belum Bayar', 'Bayar di TU'); beli(SISWA[21], 'JBY-06', 1, '', 'Belum Bayar', 'Bayar di TU');
  /* v1.6 Supervisi akademik (semester berjalan) */
  var per = CC.periodeKini(), admLengkap = function (cek) { var o = {}; CC.ADM_SUPERVISI.forEach(function (x, i) { if (x.w || i % 2) o[x.k] = { u: 'https://drive.google.com/drive/folders/contoh-' + x.k, v: cek ? 'ok' : '', c: '' }; }); return o; };
  var spv = function (kode, status, ext) {
    var r = { id: 'SPV-' + kode, NIP: NIP[kode], periode: per, status: status, adm: '', nilai_adm: '', catatan_adm: '', penilai_adm: '', tgl_adm: '', tanggal: '', jam: '', tempat: '', kelas: '', mapel: '', supervisor: '', nip_supervisor: '', diumumkan: '',
      skor: '', nilai: '', predikat: '', catatan: '', tindak_lanjut: '', tgl_obs: '', no_sk: '', tgl_sk: '', dibuat: lalu[0] + ' 07:30:00', diperbarui: lalu[2] + ' 09:00:00' };
    D.Supervisi = D.Supervisi || []; D.Supervisi.push(Object.assign(r, ext)); return r;
  };
  var ver = { nilai_adm: 90, catatan_adm: 'Perangkat lengkap & runtut. Modul ajar sudah berdiferensiasi.', penilai_adm: D.Pegawai[0].nama + ' (Kepala Sekolah)', tgl_adm: lalu[3] };
  spv('G1', 'Terjadwal', Object.assign({ adm: JSON.stringify(admLengkap(true)), tanggal: CC.tambahHari(hari, 3), jam: '08:30', tempat: 'Ruang Kelas X-1', kelas: 'X-1', mapel: 'Matematika', supervisor: D.Pegawai[0].nama, nip_supervisor: NIP.KS, diumumkan: lalu[4] + ' 10:00:00' }, ver, { nilai_adm: 88 }));
  var skorG2 = {}; CC.INSTRUMEN_SUPERVISI.forEach(function (x, i) { skorG2[x.k] = i % 4 === 0 ? 4 : 3 + (i % 3 === 0 ? 1 : 0); });
  var tot = 0; Object.keys(skorG2).forEach(function (k) { tot += skorG2[k]; }); var nG2 = Math.round(tot / (CC.INSTRUMEN_SUPERVISI.length * 4) * 10000) / 100, tSk = lalu[lalu.length - 2];
  var noSk = '001/SPV/SMA-MP/' + CC.ROMAWI_BULAN[+tSk.slice(5, 7) - 1] + '/' + tSk.slice(0, 4);
  spv('G2', 'Selesai', Object.assign({ adm: JSON.stringify(admLengkap(true)), tanggal: tSk, jam: '09:15', tempat: 'Ruang Kelas XI-1', kelas: 'XI-1', mapel: 'Pendidikan Agama Islam', supervisor: D.Pegawai[0].nama, nip_supervisor: NIP.KS, diumumkan: lalu[3] + ' 10:00:00',
    skor: JSON.stringify(skorG2), nilai: nG2, predikat: CC.predikatSupervisi(nG2), catatan: 'Pembelajaran interaktif; integrasi nilai keislaman kuat.', tindak_lanjut: 'Perbanyak asesmen formatif berbasis proyek.', tgl_obs: tSk, no_sk: noSk, tgl_sk: tSk }, ver));
  D.Surat_TU = D.Surat_TU || [];
  D.Surat_TU.push({ id: 'STU-SPV1', jenis: 'supervisi', sub: '', nomor: noSk, tanggal: tSk, perihal: 'Surat Keterangan Telah Melaksanakan Supervisi Akademik — ' + D.Pegawai[3].nama, tujuan: D.Pegawai[3].nama, NIS: '', NIP: NIP.G2, data: JSON.stringify({ id_supervisi: 'SPV-G2' }), dibuat_oleh: D.Pegawai[0].nama + ' (Kepala Sekolah)', oleh: NIP.KS, dibuat: tSk + ' 12:00:00', diperbarui: tSk + ' 12:00:00' });
  spv('G3', 'Diajukan', { adm: JSON.stringify(admLengkap(false)) });
  var revisi = admLengkap(false); revisi.modul.v = 'kurang'; revisi.modul.c = 'Modul ajar belum memuat asesmen diagnostik.'; revisi.kktp.v = 'kurang'; revisi.kktp.c = 'Tautan tidak dapat dibuka (akses dibatasi).';
  spv('G4', 'Perlu Revisi', { adm: JSON.stringify(revisi), catatan_adm: 'Lengkapi modul ajar & buka akses tautan KKTP.', penilai_adm: 'Dr. Budi Santosa, M.M. (Pengawas)', tgl_adm: lalu[4] });
  var sebagian = {}; CC.ADM_SUPERVISI.slice(0, 6).forEach(function (x) { sebagian[x.k] = { u: 'https://drive.google.com/drive/folders/contoh-' + x.k, v: '', c: '' }; });
  spv('G5', 'Draft', { adm: JSON.stringify(sebagian) });
  spv('G8', 'Terverifikasi', Object.assign({ adm: JSON.stringify(admLengkap(true)) }, ver, { nilai_adm: 92, catatan_adm: 'Administrasi sangat baik, tautan rapi per bab.' }));
  [['G1', 88, 'Menyusun perangkat pembelajaran', 'Administrasi pembelajaran'], ['G2', 90, 'Menyusun perangkat pembelajaran', 'Administrasi pembelajaran'], ['G8', 92, 'Menyusun perangkat pembelajaran', 'Administrasi pembelajaran'], ['G2', nG2, 'Melaksanakan pembelajaran', 'Supervisi akademik (observasi kelas XI-1, Pendidikan Agama Islam)']].forEach(function (x, i) {
    D.SKP.push({ id: 'SKP-SPV' + i, NIP: NIP[x[0]], periode: per, indikator: x[2], uraian: '[Supervisi] ' + x[3] + ' ' + CC.labelPeriode(per), target: '100', realisasi: x[2].indexOf('Menyusun') === 0 ? '10/10 dokumen wajib sesuai' : 'Predikat ' + CC.predikatSupervisi(x[1]), bukti_id: '', nilai: x[1], status: 'Valid',
      penilai: x[2].indexOf('Menyusun') === 0 && x[0] === 'G8' ? 'Dr. Budi Santosa, M.M. (Pengawas)' : D.Pegawai[0].nama + ' (Kepala Sekolah)', catatan: '', diperbarui: lalu[4] + ' 10:00:00' });
  });
  /* v1.6 Surat TU contoh (arsip Berkas Surat) */
  var nSurat = 1, surat = function (jenis, kode, sub, tgl, perihal, tujuan, data, NIS, NIPx) {
    nSurat++; D.Surat_TU.push({ id: 'STU-' + dua(nSurat), jenis: jenis, sub: sub, nomor: kode ? ('00' + nSurat).slice(-3) + '/' + kode + '/SMA-MP/' + CC.ROMAWI_BULAN[+tgl.slice(5, 7) - 1] + '/' + tgl.slice(0, 4) : '', tanggal: tgl, perihal: perihal, tujuan: tujuan, NIS: NIS || '', NIP: NIPx || '',
      data: JSON.stringify(data), dibuat_oleh: D.Pegawai[13].nama + ' (Kepala Tata Usaha)', oleh: NIP.TU1, dibuat: tgl + ' 09:0' + nSurat + ':00', diperbarui: tgl + ' 09:0' + nSurat + ':00' });
  };
  surat('undangan', 'UND', 'Rapat Guru', lalu[1], 'Undangan Rapat Evaluasi Tengah Semester', 'Bapak/Ibu Guru & Karyawan', { hari_tgl: CC.tambahHari(hari, 2), jam: '13.00 WIB – selesai', tempat: 'Ruang Guru', acara: 'Evaluasi pembelajaran tengah semester\nPersiapan asesmen akhir semester\nLain-lain', lampiran: '-' });
  surat('keterangan', 'SKet', 'Siswa Aktif', lalu[3], 'Surat Keterangan Siswa Aktif — ' + SISWA[4].nama, SISWA[4].nama, { keperluan: 'Persyaratan pengajuan beasiswa PIP' }, SISWA[4].NIS);
  surat('tugas', 'ST', 'Surat Tugas', lalu[4], 'Surat Tugas Pendampingan Lomba', D.Pegawai[9].nama, { petugas: [NIP.G8], kegiatan: 'Pendampingan Lomba Kompetensi Siswa bidang Informatika', tempat: 'Dinas Pendidikan Kab. Pangandaran', tgl_mulai: CC.tambahHari(hari, 5), tgl_selesai: CC.tambahHari(hari, 6), biaya: 'DIPA/BOS sekolah' }, '', NIP.G8);
  /* Log aktivitas contoh */
  [['Rina Marlina, S.Pd., M.Pd.', 'WK', 'VALIDASI JURNAL', 'Jurnal MTK X-1'], ['Neneng Rohmawati, S.E.', 'TU', 'VERIFIKASI PEMBAYARAN', 'Infak ' + CC.bulanLabel(bln[bln.length - 2])], ['Ujang Rahmat, S.Pd.', 'GR', 'CATAT PELANGGARAN', SISWA[25].nama], ['Drs. Hidayat Nurjaman, M.Pd.', 'KS', 'TERBITKAN SP', 'SP-1 ' + SISWA[25].nama], ['Yayan Sopyan, A.Md.', 'TU', 'IMPOR SISWA', '120 siswa']]
    .forEach(function (x, i) { D.Audit_Log.push({ id: idn('LOG'), waktu: lalu[lalu.length - 1 - (i % 3)] + ' ' + dua(8 + i) + ':' + dua(antara(0, 59)) + ':00', user: x[0], peran: x[1], aksi: x[2], objek: x[3], sebelum: '', sesudah: '', ip_ua: '' }); });
  D.Audit_Log.sort(function (a, b) { return a.waktu < b.waktu ? -1 : 1; });
  return { data: D, sandi: sandi, ringkas: { siswa: SISWA.length, pegawai: D.Pegawai.length, akun: D.Users.length, jurnal: D.Jurnal_KBM.length, presensiMapel: D.Presensi_Mapel.length, tagihan: D.Tagihan.length } };
};
