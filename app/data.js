// data.js — data contoh keluarga + state (localStorage) + semua hitungan anggaran.
// Semua angka dalam Rupiah per bulan, kecuali dinyatakan lain.
export const SEED = {
  keluarga: {
    nama: 'Keluarga Hartawan',
    kota: 'Makassar, Sulawesi Selatan',
    anggota: [
      { nama: 'Budi Hartawan', peran: 'Ayah — pegawai bank', pemasukan: 11500000 },
      { nama: 'Sari Hartawan', peran: 'Ibu — guru honorer + jualan kue', pemasukan: 7250000 },
      { nama: 'Dimas Hartawan', peran: 'Anak 1 — 10 tahun, kelas 5 SD', pemasukan: 0 },
      { nama: 'Kirana Hartawan', peran: 'Anak 2 — 6 tahun, kelas 1 SD', pemasukan: 0 },
    ],
  },
  // Pos wajib: harus dibayar tiap bulan apa pun yang terjadi.
  posWajib: [
    { nama: 'Cicilan rumah (KPR)', jumlah: 3500000 },
    { nama: 'Sekolah anak (SPP + les)', jumlah: 2250000 },
    { nama: 'Belanja makan pokok', jumlah: 3000000 },
    { nama: 'Transport & bensin', jumlah: 1200000 },
    { nama: 'Listrik', jumlah: 650000 },
    { nama: 'Internet rumah', jumlah: 350000 },
    { nama: 'BPJS Kesehatan keluarga', jumlah: 400000 },
    { nama: 'Air PDAM', jumlah: 180000 },
  ],
  // Pos lain: kebutuhan yang bisa diatur + keinginan.
  posLain: [
    { nama: 'Pakaian & perawatan', jumlah: 750000, jenis: 'kebutuhan' },
    { nama: 'Dana sosial & hadiah', jumlah: 400000, jenis: 'kebutuhan' },
    { nama: 'Hiburan & makan di luar', jumlah: 900000, jenis: 'keinginan' },
    { nama: 'Lain-lain tak terduga', jumlah: 470000, jenis: 'keinginan' },
  ],
  danaDarurat: {
    pengali: 6, // target = pengali x pengeluaran wajib
    terkumpul: 24500000,
    tabunganPerBulan: 2000000,
  },
  tujuan: [
    { nama: 'Dana darurat', target: 69180000, terkumpul: 24500000, perBulan: 2000000 },
    { nama: 'Pendidikan anak', target: 120000000, terkumpul: 18000000, perBulan: 1500000 },
    { nama: 'Liburan keluarga ke Bali', target: 12000000, terkumpul: 4200000, perBulan: 700000 },
    { nama: 'Renovasi dapur', target: 25000000, terkumpul: 6750000, perBulan: 500000 },
  ],
  // Tabungan nyata 6 bulan terakhir (Juni–November 2026).
  trenTabungan: [
    { bulan: 'Jun 2026', jumlah: 4100000 },
    { bulan: 'Jul 2026', jumlah: 4350000 },
    { bulan: 'Agu 2026', jumlah: 4200000 },
    { bulan: 'Sep 2026', jumlah: 4550000 },
    { bulan: 'Okt 2026', jumlah: 4600000 },
    { bulan: 'Nov 2026', jumlah: 4700000 },
  ],
  // Pengeluaran per kategori: bulan ini vs bulan lalu.
  bandingBulan: [
    { kategori: 'Makan pokok', kini: 3000000, lalu: 3150000 },
    { kategori: 'Transport', kini: 1200000, lalu: 1180000 },
    { kategori: 'Sekolah', kini: 2250000, lalu: 2250000 },
    { kategori: 'Listrik', kini: 650000, lalu: 720000 },
    { kategori: 'Hiburan', kini: 900000, lalu: 1050000 },
    { kategori: 'Pakaian', kini: 750000, lalu: 620000 },
  ],
  tips: [
    { id: 'bekal', judul: 'Bawa bekal ke kantor & sekolah', rincian: 'Masak sekali untuk makan siang sekeluarga, ganti jajan kantin.', kategori: 'Makan', hemat: 600000 },
    { id: 'pasar', judul: 'Belanja mingguan di pasar tradisional', rincian: 'Sayur, ikan, dan buah di pasar pagi lebih murah daripada supermarket.', kategori: 'Makan', hemat: 450000 },
    { id: 'masak', judul: 'Susun menu mingguan, kurangi pesan antar', rincian: 'Satu kali pesan antar bisa Rp 60–80 ribu; masak sendiri seperempatnya.', kategori: 'Makan', hemat: 500000 },
    { id: 'ac', judul: 'Matikan AC satu jam lebih awal tiap malam', rincian: 'Gunakan kipas angin menjelang subuh; tagihan listrik turun terasa.', kategori: 'Listrik', hemat: 120000 },
    { id: 'kulkas', judul: 'Atur suhu kulkas & hemat air', rincian: 'Kulkas tidak terlalu dingin, keran tidak dibiarkan mengalir saat gosok gigi.', kategori: 'Listrik', hemat: 60000 },
    { id: 'langganan', judul: 'Cek langganan aplikasi, batalkan yang tak dipakai', rincian: 'Satu-dua langganan streaming atau gim yang jarang dibuka cepat menumpuk.', kategori: 'Langganan', hemat: 150000 },
    { id: 'paket', judul: 'Gabung paket internet + TV keluarga', rincian: 'Satu paket keluarga lebih murah daripada langganan terpisah.', kategori: 'Langganan', hemat: 100000 },
    { id: 'cuci', judul: 'Cuci motor & mobil sendiri di akhir pekan', rincian: 'Ajak anak membantu — jadi kegiatan keluarga sekaligus hemat.', kategori: 'Transport', hemat: 160000 },
    { id: 'umum', judul: 'Naik transportasi umum 2× seminggu', rincian: 'Dua hari tanpa motor/mobil menghemat bensin dan parkir.', kategori: 'Transport', hemat: 180000 },
    { id: 'diskon', judul: 'Beli pakaian saat diskon akhir musim', rincian: 'Beli baju anak satu ukuran lebih besar saat obral, pakai musim depan.', kategori: 'Belanja', hemat: 200000 },
    { id: 'promo', judul: 'Manfaatkan promo belanja bulanan & cashback', rincian: 'Belanja bulanan di tanggal promo, bayar dengan dompet yang memberi cashback.', kategori: 'Belanja', hemat: 250000 },
    { id: 'botol', judul: 'Bawa botol minum isi ulang', rincian: 'Empat orang × satu botol air kemasan per hari = ratusan ribu sebulan.', kategori: 'Belanja', hemat: 90000 },
    { id: 'kebun', judul: 'Tanam cabai & sayur di pekarangan', rincian: 'Cabai, tomat, dan kangkung tumbuh mudah; potong belanja sayur.', kategori: 'Rumah', hemat: 75000 },
    { id: 'perbaiki', judul: 'Perbaiki barang sebelum beli baru', rincian: 'Kipas angin, sandal, atau tas sekolah sering masih bisa diperbaiki murah.', kategori: 'Rumah', hemat: 130000 },
  ],
  tipsDipilih: ['bekal', 'pasar', 'masak'],
  tujuanDampak: 0, // indeks tujuan yang dipercepat kalkulator dampak di halaman Tips
  hariIni: '2026-11-26',
};

const KUNCI = 'rencanakeluarga-v1';

function salin(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function muatState() {
  try {
    const mentah = localStorage.getItem(KUNCI);
    if (!mentah) return salin(SEED);
    const data = JSON.parse(mentah);
    if (!data || !data.keluarga || !Array.isArray(data.posWajib)) return salin(SEED);
    return data;
  } catch (e) {
    return salin(SEED);
  }
}

export function simpanState(state) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(state));
  } catch (e) {
    // localStorage penuh/diblokir: situs tetap jalan dengan data di memori.
  }
}

export function resetState() {
  try { localStorage.removeItem(KUNCI); } catch (e) {}
  return salin(SEED);
}

// ---- Hitungan (dipakai semua halaman) ----
export function totalPemasukan(state) {
  return state.keluarga.anggota.reduce((a, m) => a + (Number(m.pemasukan) || 0), 0);
}

export function totalWajib(state) {
  return state.posWajib.reduce((a, p) => a + (Number(p.jumlah) || 0), 0);
}

export function totalLain(state, jenis) {
  return state.posLain
    .filter((p) => !jenis || p.jenis === jenis)
    .reduce((a, p) => a + (Number(p.jumlah) || 0), 0);
}

export function totalPengeluaran(state) {
  return totalWajib(state) + totalLain(state);
}

export function sisaTabungan(state) {
  return totalPemasukan(state) - totalPengeluaran(state);
}

export function targetDanaDarurat(state) {
  return state.danaDarurat.pengali * totalWajib(state);
}

export function alokasi(state) {
  const wajib = totalWajib(state);
  const kebutuhan = totalLain(state, 'kebutuhan');
  const keinginan = totalLain(state, 'keinginan');
  const tabungan = Math.max(0, sisaTabungan(state));
  return [
    { nama: 'Pos wajib', jumlah: wajib, warna: '#0e6b4f' },
    { nama: 'Kebutuhan lain', jumlah: kebutuhan, warna: '#2f6f8f' },
    { nama: 'Keinginan', jumlah: keinginan, warna: '#c9a227' },
    { nama: 'Tabungan', jumlah: tabungan, warna: '#7ba05b' },
  ];
}

// Bulan yang dibutuhkan untuk mencapai target tujuan pada laju saat ini.
export function bulanKeTujuan(tujuan) {
  const sisa = Math.max(0, tujuan.target - tujuan.terkumpul);
  if (sisa <= 0) return 0;
  const laju = Number(tujuan.perBulan) || 0;
  if (laju <= 0) return Infinity;
  return Math.ceil(sisa / laju);
}

export function tanggalTercapai(state, tujuan) {
  const b = bulanKeTujuan(tujuan);
  if (b === 0) return 'Sudah tercapai';
  if (!isFinite(b)) return 'Belum ada laju tabungan';
  const [y, m, d] = state.hariIni.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1 + b, d));
  return t.toISOString().slice(0, 10);
}

export function totalHematTips(state) {
  const dipilih = new Set(state.tipsDipilih || []);
  return state.tips.filter((t) => dipilih.has(t.id)).reduce((a, t) => a + t.hemat, 0);
}
