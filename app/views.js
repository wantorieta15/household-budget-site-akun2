// views.js — lima halaman RencanaKeluarga (hash routes). Semua angka dari state.
import {
  totalPemasukan, totalWajib, totalLain, totalPengeluaran, sisaTabungan,
  targetDanaDarurat, alokasi, bulanKeTujuan, tanggalTercapai, totalHematTips,
} from './data.js';
import { rupiah, rupiahSingkat, persen, bulanTahun, durasiBulan } from './format.js';
import { donut, batangBanding, garisTren } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function legenda(bagian) {
  const total = bagian.reduce((a, b) => a + b.jumlah, 0) || 1;
  return '<div class="legend">' + bagian.map((b) =>
    '<span><i style="background:' + b.warna + '"></i>' + esc(b.nama) + ' — <strong>' +
    rupiah(b.jumlah) + '</strong> (' + Math.round((b.jumlah / total) * 100) + '%)</span>').join('') + '</div>';
}

function kartuStat(label, nilai, sub, kelas) {
  return '<div class="card stat' + (kelas ? ' ' + kelas : '') + '"><div class="label">' + esc(label) +
    '</div><div class="value">' + nilai + '</div><div class="sub">' + sub + '</div></div>';
}

// ---------- 1. Beranda ----------
export function viewBeranda(state) {
  const masuk = totalPemasukan(state);
  const keluar = totalPengeluaran(state);
  const sisa = sisaTabungan(state);
  const terpakai = masuk > 0 ? (keluar / masuk) * 100 : 0;
  const bagian = alokasi(state);
  const tigaBesar = [...state.posWajib].sort((a, b) => b.jumlah - a.jumlah).slice(0, 3);
  const anggota = state.keluarga.anggota.map((m) =>
    '<div class="member"><span class="avatar" aria-hidden="true">' + esc(m.nama.charAt(0)) + '</span>' +
    '<div><strong>' + esc(m.nama) + '</strong><br><span class="muted">' + esc(m.peran) + '</span></div>' +
    '<div style="margin-left:auto;text-align:right"><strong>' + rupiah(m.pemasukan) + '</strong><br><span class="muted">/ bulan</span></div></div>'
  ).join('');
  const barisBesar = tigaBesar.map((p, i) =>
    '<tr><td>' + (i + 1) + '. ' + esc(p.nama) + '</td><td class="num">' + rupiah(p.jumlah) + '</td></tr>').join('');

  return '' +
    '<h1>Anggaran keluarga bulan November 2026</h1>' +
    '<p class="lead">Satu halaman untuk melihat ke mana perginya ' + rupiah(masuk) + ' pemasukan ' +
    esc(state.keluarga.nama) + ' — dan berapa yang tersisa untuk ditabung.</p>' +
    '<div class="grid grid-4">' +
    kartuStat('Pemasukan gabungan', rupiah(masuk), '2 pencari nafkah', 'good') +
    kartuStat('Pengeluaran bulan ini', rupiah(keluar), Math.round(terpakai) + '% dari pemasukan', terpakai > 90 ? 'warn' : '') +
    kartuStat('Sisa untuk ditabung', rupiah(sisa), rupiahSingkat(sisa) + ' per bulan', sisa > 0 ? 'good' : 'warn') +
    kartuStat('Dana darurat terkumpul', rupiah(state.danaDarurat.terkumpul), Math.round((state.danaDarurat.terkumpul / targetDanaDarurat(state)) * 100) + '% dari target ' + rupiahSingkat(targetDanaDarurat(state)), '') +
    '</div>' +
    '<div class="grid grid-2" style="margin-top:16px">' +
    '<section class="card"><h2>Alokasi bulan ini</h2><div class="chart-box">' + donut(bagian) + '</div>' + legenda(bagian) +
    '<p class="hint">Donat dihitung langsung dari pos wajib, kebutuhan, keinginan, dan sisa tabungan di atas. Ubah angka di halaman Perencana — donat ini ikut berubah.</p></section>' +
    '<section class="card"><h2>' + esc(state.keluarga.nama) + '</h2><p class="muted">' + esc(state.keluarga.kota) +
    ' — 2 dewasa + 2 anak. Pemasukan tiap anggota bisa diubah di halaman Perencana.</p>' + anggota + '</section>' +
    '</div>' +
    '<div class="grid grid-2" style="margin-top:16px">' +
    '<section class="card"><h2>Tiga pos wajib terbesar</h2><table><thead><tr><th>Pos</th><th class="num">Jumlah / bulan</th></tr></thead><tbody>' +
    barisBesar + '</tbody></table></section>' +
    '<section class="card"><h2>Langkah hemat bulan ini</h2><p>Dari <strong>' + state.tips.length +
    ' tips hemat</strong> di halaman Tips Hemat, keluarga ini sudah mencentang ' + state.tipsDipilih.length +
    ' tips — potensi hemat <strong>' + rupiah(totalHematTips(state)) + ' / bulan</strong>.</p>' +
    '<p>Tambahan itu saja bisa memangkas waktu mencapai dana darurat dari ' +
    durasiBulan(bulanKeTujuan(state.tujuan[0])) + ' menjadi lebih cepat — hitung di halaman Tips Hemat.</p>' +
    '<p><a class="btn" href="#/tips">Lihat tips hemat</a> <a class="btn btn-ghost" href="#/rencana">Buka perencana</a></p></section>' +
    '</div>';
}

// ---------- 2. Perencana Keluarga ----------
export function viewRencana(state) {
  const masuk = totalPemasukan(state);
  const wajib = totalWajib(state);
  const target = targetDanaDarurat(state);
  const dd = state.danaDarurat;
  const persenDD = target > 0 ? Math.min(100, Math.round((dd.terkumpul / target) * 100)) : 0;
  const sisaDD = Math.max(0, target - dd.terkumpul);
  const bulanDD = dd.tabunganPerBulan > 0 ? Math.ceil(sisaDD / dd.tabunganPerBulan) : Infinity;

  const anggota = state.keluarga.anggota.map((m, i) =>
    '<div class="member"><span class="avatar" aria-hidden="true">' + esc(m.nama.charAt(0)) + '</span>' +
    '<div style="flex:1"><label for="anggota-' + i + '">' + esc(m.nama) + ' — ' + esc(m.peran) + '</label>' +
    '<input type="number" id="anggota-' + i + '" min="0" step="50000" value="' + m.pemasukan +
    '" data-field="keluarga.anggota.' + i + '.pemasukan" inputmode="numeric"></div></div>'
  ).join('');

  const barisWajib = state.posWajib.map((p, i) =>
    '<tr><td>' + esc(p.nama) + '</td>' +
    '<td class="num"><input type="number" min="0" step="10000" value="' + p.jumlah +
    '" data-field="posWajib.' + i + '.jumlah" inputmode="numeric" aria-label="Jumlah ' + esc(p.nama) + '"></td>' +
    '<td><button type="button" class="btn-danger" data-action="hapus-pos" data-index="' + i + '">Hapus</button></td></tr>'
  ).join('');

  const barisLain = state.posLain.map((p, i) =>
    '<tr><td>' + esc(p.nama) + ' <span class="tag">' + esc(p.jenis) + '</span></td>' +
    '<td class="num"><input type="number" min="0" step="10000" value="' + p.jumlah +
    '" data-field="posLain.' + i + '.jumlah" inputmode="numeric" aria-label="Jumlah ' + esc(p.nama) + '"></td>' +
    '<td><button type="button" class="btn-danger" data-action="hapus-pos-lain" data-index="' + i + '">Hapus</button></td></tr>'
  ).join('');

  return '' +
    '<h1>Perencana Keluarga</h1>' +
    '<p class="lead">Ubah pemasukan atau pos apa pun — total di bawah, donat di Beranda, dan semua grafik ikut berubah seketika.</p>' +
    '<div class="grid grid-2">' +
    '<section class="card"><h2>Pemasukan tiap anggota</h2>' + anggota +
    '<p><strong>Total pemasukan: ' + rupiah(masuk) + ' / bulan</strong></p></section>' +
    '<section class="card"><h2>Kalkulator dana darurat</h2>' +
    '<label for="pengali">Target dana darurat (kelipatan pengeluaran wajib)</label>' +
    '<select id="pengali" data-field="danaDarurat.pengali">' +
    [3, 6, 9, 12].map((n) => '<option value="' + n + '"' + (dd.pengali === n ? ' selected' : '') + '>' + n + ' × pengeluaran wajib</option>').join('') +
    '</select>' +
    '<p style="margin-top:12px">Target: <strong>' + rupiah(target) + '</strong> &nbsp;·&nbsp; Terkumpul: <strong>' + rupiah(dd.terkumpul) + '</strong></p>' +
    '<div class="progress" role="progressbar" aria-valuenow="' + persenDD + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + persenDD + '%"></span></div>' +
    '<p><span class="pct">' + persenDD + '% tercapai</span> — kurang <strong>' + rupiah(sisaDD) + '</strong></p>' +
    '<label for="dd-bulan">Menabung dana darurat per bulan</label>' +
    '<input type="number" id="dd-bulan" min="0" step="50000" value="' + dd.tabunganPerBulan + '" data-field="danaDarurat.tabunganPerBulan" inputmode="numeric">' +
    '<p class="hint">' + (isFinite(bulanDD) ? 'Dengan laju ini, dana darurat penuh dalam <strong>' + durasiBulan(bulanDD) + '</strong>.' : 'Isi laju tabungan di atas untuk melihat estimasi.') + '</p></section>' +
    '</div>' +
    '<section class="card" style="margin-top:16px"><h2>Pos wajib — total ' + rupiah(wajib) + ' / bulan</h2>' +
    '<table><thead><tr><th>Pos</th><th class="num">Jumlah / bulan</th><th></th></tr></thead><tbody>' + barisWajib +
    '<tr class="total"><td>Total pos wajib</td><td class="num">' + rupiah(wajib) + '</td><td></td></tr></tbody></table>' +
    '<div class="field-row" style="margin-top:14px"><div><label for="pos-baru-nama">Tambah pos wajib</label>' +
    '<input type="text" id="pos-baru-nama" placeholder="cth. Iuran RT"></div>' +
    '<div><label for="pos-baru-jumlah">Jumlah (Rp / bulan)</label>' +
    '<input type="number" id="pos-baru-jumlah" min="0" step="10000" placeholder="100000"></div></div>' +
    '<p style="margin-top:10px"><button type="button" class="btn btn-small" data-action="tambah-pos">+ Tambah pos wajib</button></p></section>' +
    '<section class="card" style="margin-top:16px"><h2>Pos lain — total ' + rupiah(totalLain(state)) + ' / bulan</h2>' +
    '<table><thead><tr><th>Pos</th><th class="num">Jumlah / bulan</th><th></th></tr></thead><tbody>' + barisLain +
    '<tr class="total"><td>Total pos lain</td><td class="num">' + rupiah(totalLain(state)) + '</td><td></td></tr></tbody></table>' +
    '<div class="field-row-3" style="margin-top:14px"><div><label for="pos-lain-nama">Tambah pos lain</label>' +
    '<input type="text" id="pos-lain-nama" placeholder="cth. Langganan koran"></div>' +
    '<div><label for="pos-lain-jumlah">Jumlah (Rp / bulan)</label>' +
    '<input type="number" id="pos-lain-jumlah" min="0" step="10000" placeholder="50000"></div>' +
    '<div><label for="pos-lain-jenis">Jenis</label><select id="pos-lain-jenis"><option value="kebutuhan">Kebutuhan</option><option value="keinginan">Keinginan</option></select></div></div>' +
    '<p style="margin-top:10px"><button type="button" class="btn btn-small" data-action="tambah-pos-lain">+ Tambah pos lain</button></p>' +
    '<div class="callout"><strong>Ringkasan:</strong> pemasukan ' + rupiah(masuk) + ' − pengeluaran ' + rupiah(totalPengeluaran(state)) +
    ' = <strong>sisa ' + rupiah(sisaTabungan(state)) + ' / bulan</strong> untuk ditabung. ' +
    (sisaTabungan(state) < 0 ? 'Pengeluaran melebihi pemasukan — kurangi pos keinginan atau tambah pemasukan.' : 'Sisa ini yang mengisi tujuan tabungan di halaman Tujuan.') + '</div></section>';
}

// ---------- 3. Tujuan Tabungan ----------
export function viewTujuan(state) {
  const kartu = state.tujuan.map((t, i) => {
    const persenT = t.target > 0 ? Math.min(100, Math.round((t.terkumpul / t.target) * 100)) : 0;
    const bulan = bulanKeTujuan(t);
    const iso = tanggalTercapai(state, t);
    return '<section class="card"><div class="goal-head"><h3>' + esc(t.nama) + '</h3><span class="pct">' + persenT + '%</span></div>' +
      '<div class="progress' + (persenT >= 100 ? ' gold' : '') + '" role="progressbar" aria-valuenow="' + persenT +
      '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + persenT + '%"></span></div>' +
      '<p><strong>' + rupiah(t.terkumpul) + '</strong> dari target <strong>' + rupiah(t.target) + '</strong><br>' +
      '<span class="muted">Kurang ' + rupiah(Math.max(0, t.target - t.terkumpul)) + '</span></p>' +
      '<p>' + (bulan === 0 ? '🎉 Tujuan ini sudah tercapai!' :
        'Tercapai sekitar <strong>' + bulanTahun(iso) + '</strong> (' + durasiBulan(bulan) +
        ' lagi) bila menabung ' + rupiah(t.perBulan) + ' / bulan.') + '</p>' +
      '<div class="field-row"><div><label for="tujuan-terkumpul-' + i + '">Terkumpul (Rp)</label>' +
      '<input type="number" id="tujuan-terkumpul-' + i + '" min="0" step="50000" value="' + t.terkumpul +
      '" data-field="tujuan.' + i + '.terkumpul" inputmode="numeric"></div>' +
      '<div><label for="tujuan-bulan-' + i + '">Tabungan / bulan (Rp)</label>' +
      '<input type="number" id="tujuan-bulan-' + i + '" min="0" step="50000" value="' + t.perBulan +
      '" data-field="tujuan.' + i + '.perBulan" inputmode="numeric"></div></div>' +
      '<p style="margin-top:12px"><button type="button" class="btn-danger" data-action="hapus-tujuan" data-index="' + i + '">Hapus tujuan ini</button></p></section>';
  }).join('');

  return '' +
    '<h1>Tujuan Tabungan</h1>' +
    '<p class="lead">Empat tujuan keluarga — dari dana darurat sampai liburan. Ubah angka terkumpul atau laju tabungan, tanggal tercapai langsung dihitung ulang.</p>' +
    '<div class="grid grid-2">' + kartu + '</div>' +
    '<section class="card" style="margin-top:16px"><h2>Tambah tujuan baru</h2>' +
    '<div class="field-row-3"><div><label for="tujuan-baru-nama">Nama tujuan</label>' +
    '<input type="text" id="tujuan-baru-nama" placeholder="cth. Umrah keluarga"></div>' +
    '<div><label for="tujuan-baru-target">Target (Rp)</label>' +
    '<input type="number" id="tujuan-baru-target" min="0" step="100000" placeholder="50000000"></div>' +
    '<div><label for="tujuan-baru-terkumpul">Sudah terkumpul (Rp)</label>' +
    '<input type="number" id="tujuan-baru-terkumpul" min="0" step="50000" placeholder="0"></div></div>' +
    '<div class="field-row" style="margin-top:12px"><div><label for="tujuan-baru-bulan">Tabungan per bulan (Rp)</label>' +
    '<input type="number" id="tujuan-baru-bulan" min="0" step="50000" placeholder="1000000"></div></div>' +
    '<p style="margin-top:12px"><button type="button" class="btn" data-action="tambah-tujuan">+ Tambah tujuan</button></p>' +
    '<p class="hint">Total laju tabungan semua tujuan sebaiknya tidak melebihi sisa anggaran ' +
    rupiah(sisaTabungan(state)) + ' / bulan — kalau melebihi, kurangi salah satu laju atau tambah pemasukan.</p></section>';
}

// ---------- 4. Visualisasi ----------
export function viewGrafik(state) {
  const bagian = alokasi(state);
  const baris = state.bandingBulan.map((b) => {
    const d = b.lalu > 0 ? ((b.kini - b.lalu) / b.lalu) * 100 : 0;
    const kelas = d > 0 ? 'delta-up' : 'delta-down';
    const teks = d === 0 ? 'tetap' : persen(d);
    return '<tr><td>' + esc(b.kategori) + '</td><td class="num">' + rupiah(b.lalu) + '</td><td class="num">' +
      rupiah(b.kini) + '</td><td class="num ' + kelas + '">' + teks + '</td></tr>';
  }).join('');
  const totalKini = state.bandingBulan.reduce((a, b) => a + b.kini, 0);
  const totalLalu = state.bandingBulan.reduce((a, b) => a + b.lalu, 0);
  const dTotal = totalLalu > 0 ? ((totalKini - totalLalu) / totalLalu) * 100 : 0;
  const tren = state.trenTabungan;
  const trenNaik = tren[tren.length - 1].jumlah - tren[0].jumlah;

  return '' +
    '<h1>Visualisasi Anggaran</h1>' +
    '<p class="lead">Tiga gambar dari data yang sama: ke mana uang pergi, bagaimana bulan ini dibanding bulan lalu, dan apakah tabungan naik.</p>' +
    '<div class="grid grid-2">' +
    '<section class="card"><h2>Alokasi bulan ini</h2><div class="chart-box">' + donut(bagian, 240) + '</div>' + legenda(bagian) + '</section>' +
    '<section class="card"><h2>Tren tabungan 6 bulan</h2><div class="chart-box">' + garisTren(tren) + '</div>' +
    '<p>Tabungan naik <strong>' + rupiah(trenNaik) + '</strong> dari ' + esc(tren[0].bulan) + ' (' + rupiah(tren[0].jumlah) +
    ') ke ' + esc(tren[tren.length - 1].bulan) + ' (' + rupiah(tren[tren.length - 1].jumlah) + '). ' +
    'Rata-rata tabungan 6 bulan: <strong>' + rupiah(Math.round(tren.reduce((a, t) => a + t.jumlah, 0) / tren.length)) + ' / bulan</strong>.</p></section>' +
    '</div>' +
    '<section class="card" style="margin-top:16px"><h2>Bulan ini vs bulan lalu — per kategori</h2>' +
    '<div class="chart-box">' + batangBanding(state.bandingBulan) + '</div>' +
    '<p class="hint"><span style="color:#0e6b4f">■</span> Bulan ini &nbsp; <span style="color:#b9c9bd">■</span> Bulan lalu</p>' +
    '<table><thead><tr><th>Kategori</th><th class="num">Bulan lalu</th><th class="num">Bulan ini</th><th class="num">Perubahan</th></tr></thead><tbody>' + baris +
    '<tr class="total"><td>Total 6 kategori</td><td class="num">' + rupiah(totalLalu) + '</td><td class="num">' + rupiah(totalKini) +
    '</td><td class="num ' + (dTotal > 0 ? 'delta-up' : 'delta-down') + '">' + persen(dTotal) + '</td></tr></tbody></table>' +
    '<div class="callout"><strong>Yang paling membaik:</strong> hiburan turun 14,3% dan listrik turun 9,7% dibanding bulan lalu. ' +
    '<strong>Yang perlu dijaga:</strong> pakaian naik 21,0% — cek apakah itu belanja musiman atau kebiasaan baru.</div></section>';
}

// ---------- 5. Tips Hemat ----------
export function viewTips(state) {
  const dipilih = new Set(state.tipsDipilih || []);
  const hemat = totalHematTips(state);
  const daftar = state.tips.map((t) => {
    const on = dipilih.has(t.id);
    return '<div class="tip' + (on ? ' done' : '') + '"><input type="checkbox" id="tip-' + t.id + '" data-tip="' + t.id + '"' +
      (on ? ' checked' : '') + ' aria-label="' + esc(t.judul) + '">' +
      '<div><label for="tip-' + t.id + '" class="tip-title"><strong>' + esc(t.judul) + '</strong></label><br>' +
      '<span class="tag">' + esc(t.kategori) + '</span><span class="muted">' + esc(t.rincian) + '</span></div>' +
      '<span class="hemat">' + rupiah(t.hemat) + ' / bln</span></div>';
  }).join('');

  const opsiTujuan = state.tujuan.map((t, i) =>
    '<option value="' + i + '"' + (state.tujuanDampak === i ? ' selected' : '') + '>' + esc(t.nama) + '</option>').join('');
  const idx = typeof state.tujuanDampak === 'number' ? state.tujuanDampak : 0;
  const tujuan = state.tujuan[idx] || state.tujuan[0];
  const bulanNormal = bulanKeTujuan(tujuan);
  const lajuBaru = (Number(tujuan.perBulan) || 0) + hemat;
  const sisaTujuan = Math.max(0, tujuan.target - tujuan.terkumpul);
  const bulanBaru = lajuBaru > 0 ? Math.ceil(sisaTujuan / lajuBaru) : Infinity;
  const hematSetahun = hemat * 12;

  return '' +
    '<h1>Tips Hemat Keluarga</h1>' +
    '<p class="lead">' + state.tips.length + ' tips hemat yang bisa langsung dipraktikkan — centang yang sanggup dilakukan, total potensi hemat dihitung otomatis.</p>' +
    '<div class="callout gold"><span class="kpi-big">' + rupiah(hemat) + ' / bulan</span><br>' +
    'potensi hemat dari ' + dipilih.size + ' tips yang dicentang — setara <strong>' + rupiah(hematSetahun) + ' setahun</strong>. ' +
    '<button type="button" class="btn btn-ghost btn-small" data-action="pilih-semua-tips">Centang semua</button> ' +
    '<button type="button" class="btn btn-ghost btn-small" data-action="hapus-semua-tips">Bersihkan</button></div>' +
    '<section class="card"><h2>Semua tips</h2>' + daftar + '</section>' +
    '<section class="card" style="margin-top:16px"><h2>Kalkulator dampak: seberapa cepat tujuan tercapai?</h2>' +
    '<label for="dampak-tujuan">Tujuan yang dipercepat</label>' +
    '<select id="dampak-tujuan" data-field="tujuanDampak">' + opsiTujuan + '</select>' +
    '<p style="margin-top:12px">Tanpa tips: <strong>' + esc(tujuan.nama) + '</strong> tercapai sekitar <strong>' +
    bulanTahun(tanggalTercapai(state, tujuan)) + '</strong> (' + durasiBulan(bulanNormal) + ' lagi, menabung ' + rupiah(tujuan.perBulan) + ' / bulan).</p>' +
    '<p>Dengan tambahan hemat ' + rupiah(hemat) + ' / bulan → laju menjadi <strong>' + rupiah(lajuBaru) + ' / bulan</strong>, tercapai sekitar <strong>' +
    (isFinite(bulanBaru) ? bulanTahun(tanggalTercapai(state, { ...tujuan, perBulan: lajuBaru })) : '—') + '</strong>' +
    (isFinite(bulanBaru) && isFinite(bulanNormal) && bulanBaru < bulanNormal
      ? ' — <strong class="pct">lebih cepat ' + durasiBulan(bulanNormal - bulanBaru) + '!</strong>' : '.') + '</p>' +
    '<p class="hint">Tips yang dicentang tersimpan di peramban Anda dan tetap tercentang saat halaman dibuka lagi.</p></section>';
}
