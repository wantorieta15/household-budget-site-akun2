// format.js — semua pemformatan angka dan tanggal berbahasa Indonesia.
const rupiahFmt = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

// "Rp 18.750.000"
export function rupiah(n) {
  return rupiahFmt.format(Math.round(Number(n) || 0));
}

// "Rp 18,75 jt" untuk label grafik yang sempit.
export function rupiahSingkat(n) {
  const v = Number(n) || 0;
  const abs = Math.abs(v);
  if (abs >= 1000000000) return 'Rp ' + (v / 1000000000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' M';
  if (abs >= 1000000) return 'Rp ' + (v / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' jt';
  if (abs >= 1000) return 'Rp ' + (v / 1000).toLocaleString('id-ID', { maximumFractionDigits: 0 }) + ' rb';
  return rupiah(v);
}

// "+4,8%" atau "−9,7%" (tanda minus panjang, gaya Indonesia).
export function persen(n, digits = 1) {
  const v = Number(n) || 0;
  const teks = Math.abs(v).toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits }) + '%';
  if (v > 0) return '+' + teks;
  if (v < 0) return '−' + teks;
  return '0%';
}

const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

// "November 2027" dari tanggal ISO.
export function bulanTahun(iso) {
  if (!iso) return '—';
  const [y, m] = iso.split('-').map(Number);
  if (!y || !m) return '—';
  return NAMA_BULAN[m - 1] + ' ' + y;
}

// Tambah sejumlah bulan ke tanggal ISO "YYYY-MM-DD" -> "YYYY-MM-DD".
export function tambahBulan(iso, bulan) {
  const [y, m, d] = iso.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1 + bulan, d));
  const yy = t.getUTCFullYear();
  const mm = String(t.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(t.getUTCDate()).padStart(2, '0');
  return yy + '-' + mm + '-' + dd;
}

// "23 bulan" atau "5 tahun 8 bulan".
export function durasiBulan(n) {
  const b = Math.max(0, Math.ceil(n));
  if (b === 0) return 'bulan ini';
  if (b < 12) return b + ' bulan';
  const th = Math.floor(b / 12);
  const sisa = b % 12;
  return sisa === 0 ? th + ' tahun' : th + ' tahun ' + sisa + ' bulan';
}
