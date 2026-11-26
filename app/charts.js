// charts.js — grafik SVG murni (tanpa library, tanpa canvas, tanpa network).
import { rupiahSingkat } from './format.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Donat alokasi: irisan digambar sebagai busur lingkaran (stroke-dasharray).
export function donut(bagian, ukuran = 260) {
  const total = bagian.reduce((a, b) => a + b.jumlah, 0) || 1;
  const cx = ukuran / 2;
  const cy = ukuran / 2;
  const r = ukuran / 2 - 22;
  const keliling = 2 * Math.PI * r;
  let offset = 0;
  const busur = bagian.map((b) => {
    const fraksi = b.jumlah / total;
    const panjang = fraksi * keliling;
    const s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + b.warna +
      '" stroke-width="34" stroke-dasharray="' + Math.max(0, panjang - 2).toFixed(2) + ' ' + keliling.toFixed(2) +
      '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
    offset += panjang;
    return s;
  }).join('');
  const tengah = '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="donut-center" font-size="15">Total</text>' +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="donut-center" font-size="17" font-weight="700">' +
    esc(rupiahSingkat(total)) + '</text>';
  return '<svg viewBox="0 0 ' + ukuran + ' ' + ukuran + '" width="' + ukuran + '" height="' + ukuran +
    '" role="img" aria-label="Diagram donat alokasi anggaran">' + busur + tengah + '</svg>';
}

// Batang berdampingan: bulan ini vs bulan lalu per kategori.
export function batangBanding(baris, lebar = 640, tinggi = 300) {
  const maks = Math.max.apply(null, baris.flatMap((b) => [b.kini, b.lalu]).concat([1]));
  const kiri = 92;
  const bawah = 30;
  const atas = 14;
  const areaTinggi = tinggi - atas - bawah;
  const lebarGrup = (lebar - kiri - 16) / baris.length;
  const lebarBatang = Math.min(34, lebarGrup / 3);
  let svg = '<svg viewBox="0 0 ' + lebar + ' ' + tinggi + '" width="100%" role="img" aria-label="Perbandingan pengeluaran bulan ini dan bulan lalu">';
  for (let g = 0; g <= 4; g++) {
    const nilai = (maks * g) / 4;
    const y = atas + areaTinggi - (areaTinggi * g) / 4;
    svg += '<line x1="' + kiri + '" y1="' + y.toFixed(1) + '" x2="' + (lebar - 8) + '" y2="' + y.toFixed(1) +
      '" stroke="#e4dcc8" stroke-width="1"/><text x="' + (kiri - 8) + '" y="' + (y + 4).toFixed(1) +
      '" text-anchor="end" font-size="11" fill="#5a6b62">' + esc(rupiahSingkat(nilai)) + '</text>';
  }
  baris.forEach((b, i) => {
    const x0 = kiri + i * lebarGrup + (lebarGrup - lebarBatang * 2 - 8) / 2;
    const hKini = (b.kini / maks) * areaTinggi;
    const hLalu = (b.lalu / maks) * areaTinggi;
    const yKini = atas + areaTinggi - hKini;
    const yLalu = atas + areaTinggi - hLalu;
    svg += '<rect x="' + x0.toFixed(1) + '" y="' + yLalu.toFixed(1) + '" width="' + lebarBatang + '" height="' + hLalu.toFixed(1) +
      '" rx="3" fill="#b9c9bd"><title>' + esc(b.kategori) + ' bulan lalu: ' + esc(rupiahSingkat(b.lalu)) + '</title></rect>';
    svg += '<rect x="' + (x0 + lebarBatang + 8).toFixed(1) + '" y="' + yKini.toFixed(1) + '" width="' + lebarBatang + '" height="' + hKini.toFixed(1) +
      '" rx="3" fill="#0e6b4f"><title>' + esc(b.kategori) + ' bulan ini: ' + esc(rupiahSingkat(b.kini)) + '</title></rect>';
    svg += '<text x="' + (x0 + lebarBatang + 4).toFixed(1) + '" y="' + (tinggi - 10) + '" text-anchor="middle" font-size="12" fill="#22312a">' +
      esc(b.kategori) + '</text>';
  });
  svg += '</svg>';
  return svg;
}

// Garis tren tabungan 6 bulan.
export function garisTren(titik, lebar = 640, tinggi = 260) {
  const nilai = titik.map((t) => t.jumlah);
  const maks = Math.max.apply(null, nilai);
  const min = Math.min.apply(null, nilai);
  const rentang = Math.max(1, maks - min);
  const kiri = 76;
  const bawah = 28;
  const atas = 16;
  const areaLebar = lebar - kiri - 20;
  const areaTinggi = tinggi - atas - bawah;
  const bawahPad = min - rentang * 0.35;
  const atasPad = maks + rentang * 0.35;
  const x = (i) => kiri + (areaLebar * i) / (titik.length - 1);
  const y = (v) => atas + areaTinggi * (1 - (v - bawahPad) / (atasPad - bawahPad));
  let svg = '<svg viewBox="0 0 ' + lebar + ' ' + tinggi + '" width="100%" role="img" aria-label="Tren tabungan enam bulan terakhir">';
  for (let g = 0; g <= 3; g++) {
    const v = bawahPad + ((atasPad - bawahPad) * g) / 3;
    const yy = y(v);
    svg += '<line x1="' + kiri + '" y1="' + yy.toFixed(1) + '" x2="' + (lebar - 12) + '" y2="' + yy.toFixed(1) +
      '" stroke="#e4dcc8" stroke-width="1"/><text x="' + (kiri - 8) + '" y="' + (yy + 4).toFixed(1) +
      '" text-anchor="end" font-size="11" fill="#5a6b62">' + esc(rupiahSingkat(v)) + '</text>';
  }
  const garis = titik.map((t, i) => (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ' ' + y(t.jumlah).toFixed(1)).join(' ');
  svg += '<path d="' + garis + '" fill="none" stroke="#0e6b4f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  svg += '<path d="' + garis + ' L' + x(titik.length - 1).toFixed(1) + ' ' + (atas + areaTinggi).toFixed(1) +
    ' L' + x(0).toFixed(1) + ' ' + (atas + areaTinggi).toFixed(1) + ' Z" fill="#0e6b4f" fill-opacity="0.08"/>';
  titik.forEach((t, i) => {
    const jangkar = i === 0 ? 'start' : (i === titik.length - 1 ? 'end' : 'middle');
    const xLabel = i === 0 ? kiri : (i === titik.length - 1 ? lebar - 8 : x(i));
    svg += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(t.jumlah).toFixed(1) + '" r="5" fill="#c9a227" stroke="#0a4f3a" stroke-width="2">' +
      '<title>' + esc(t.bulan) + ': ' + esc(rupiahSingkat(t.jumlah)) + '</title></circle>';
    svg += '<text x="' + xLabel.toFixed(1) + '" y="' + (y(t.jumlah) - 11).toFixed(1) + '" text-anchor="' + jangkar + '" font-size="11" font-weight="700" fill="#0a4f3a">' +
      esc(rupiahSingkat(t.jumlah)) + '</text>';
    svg += '<text x="' + xLabel.toFixed(1) + '" y="' + (tinggi - 8) + '" text-anchor="' + jangkar + '" font-size="12" fill="#22312a">' + esc(t.bulan) + '</text>';
  });
  svg += '</svg>';
  return svg;
}
