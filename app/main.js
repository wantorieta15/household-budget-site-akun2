// main.js — router hash + interaksi. Semua state lewat data.js; render ulang per perubahan.
import { muatState, simpanState, resetState } from './data.js';
import { viewBeranda, viewRencana, viewTujuan, viewGrafik, viewTips } from './views.js';

const RUTE = {
  '/': viewBeranda,
  '/rencana': viewRencana,
  '/tujuan': viewTujuan,
  '/grafik': viewGrafik,
  '/tips': viewTips,
};

let state = muatState();
const app = document.getElementById('app');

function ruteAktif() {
  const hash = (location.hash || '#/').replace(/^#/, '');
  return RUTE[hash] ? hash : '/';
}

function render() {
  const rute = ruteAktif();
  app.innerHTML = RUTE[rute](state);
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-nav') === rute);
  });
  window.scrollTo(0, 0);
}

// Tulis nilai ke state lewat path "a.b.0.c" (angka jadi indeks array).
function setPath(path, nilai) {
  const bagian = path.split('.');
  let obj = state;
  for (let i = 0; i < bagian.length - 1; i++) {
    obj = obj[bagian[i]];
  }
  obj[bagian[bagian.length - 1]] = nilai;
}

function nilaiInput(el) {
  if (el.type === 'number' || el.type === 'range') {
    const n = parseInt(el.value, 10);
    return Number.isFinite(n) ? Math.max(0, n) : 0;
  }
  if (el.tagName === 'SELECT') return el.value;
  return el.value;
}

document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.matches('[data-field]')) {
    let v = nilaiInput(el);
    if (el.dataset.field === 'danaDarurat.pengali' || el.dataset.field === 'tujuanDampak') v = parseInt(v, 10);
    setPath(el.dataset.field, v);
    simpanState(state);
    render();
    return;
  }
  if (el.matches('[data-tip]')) {
    const id = el.dataset.tip;
    const daftar = new Set(state.tipsDipilih || []);
    if (el.checked) daftar.add(id); else daftar.delete(id);
    state.tipsDipilih = [...daftar];
    simpanState(state);
    render();
  }
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const aksi = btn.dataset.action;

  if (aksi === 'reset-seed') {
    state = resetState();
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'hapus-pos') {
    state.posWajib.splice(parseInt(btn.dataset.index, 10), 1);
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'hapus-pos-lain') {
    state.posLain.splice(parseInt(btn.dataset.index, 10), 1);
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'tambah-pos') {
    const nama = document.getElementById('pos-baru-nama').value.trim();
    const jumlah = parseInt(document.getElementById('pos-baru-jumlah').value, 10);
    if (!nama || !Number.isFinite(jumlah) || jumlah <= 0) return;
    state.posWajib.push({ nama, jumlah });
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'tambah-pos-lain') {
    const nama = document.getElementById('pos-lain-nama').value.trim();
    const jumlah = parseInt(document.getElementById('pos-lain-jumlah').value, 10);
    const jenis = document.getElementById('pos-lain-jenis').value;
    if (!nama || !Number.isFinite(jumlah) || jumlah <= 0) return;
    state.posLain.push({ nama, jumlah, jenis });
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'hapus-tujuan') {
    state.tujuan.splice(parseInt(btn.dataset.index, 10), 1);
    if (state.tujuanDampak >= state.tujuan.length) state.tujuanDampak = 0;
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'tambah-tujuan') {
    const nama = document.getElementById('tujuan-baru-nama').value.trim();
    const target = parseInt(document.getElementById('tujuan-baru-target').value, 10);
    const terkumpul = parseInt(document.getElementById('tujuan-baru-terkumpul').value, 10) || 0;
    const perBulan = parseInt(document.getElementById('tujuan-baru-bulan').value, 10) || 0;
    if (!nama || !Number.isFinite(target) || target <= 0) return;
    state.tujuan.push({ nama, target, terkumpul, perBulan });
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'pilih-semua-tips') {
    state.tipsDipilih = state.tips.map((t) => t.id);
    simpanState(state);
    render();
    return;
  }
  if (aksi === 'hapus-semua-tips') {
    state.tipsDipilih = [];
    simpanState(state);
    render();
    return;
  }
});

window.addEventListener('hashchange', render);
render();
