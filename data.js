/* ============================================================
   data.js — shared data layer (localStorage) for:
   - Kalkulator HPP & Margin (index.html)
   - Admin / CMS bahan baku & formula (admin.html)
   Semua data disimpan di browser (localStorage), tidak ada server.
   ============================================================ */

const STORAGE_KEY = 'ccp_hpp_data_v1';

const DEFAULT_DATA = {
  bahan: [
    { id: 'tex_super',   nama: 'Texapon K12 Korea (70%)',     harga: 58000, satuan: 'kg' },
    { id: 'tex_a',       nama: 'Texapon K12 China (68%)',     harga: 52000, satuan: 'kg' },
    { id: 'tex_n70',     nama: 'Texapon N70 (70%)',           harga: 46000, satuan: 'kg' },
    { id: 'tex_china',   nama: 'Texapon China standar (68%)', harga: 40500, satuan: 'kg' },
    { id: 'las',         nama: 'LAS Cair',                    harga: 23000, satuan: 'kg' },
    { id: 'sulfat',      nama: 'Sodium Sulfat',               harga: 4000,  satuan: 'kg' },
    { id: 'garam',       nama: 'Garam Halus / NaCl',          harga: 6000,  satuan: 'kg' },
    { id: 'edta',        nama: 'EDTA 4Na',                    harga: 90000, satuan: 'kg' },
    { id: 'amphitol',    nama: 'Amphitol / Foam Booster',     harga: 33000, satuan: 'L' },
    { id: 'jeruk_nipis', nama: 'Bibit Jeruk Nipis',           harga: 100000, satuan: 'L' },
    { id: 'warna',       nama: 'Pewarna Cair',                harga: 75000, satuan: 'L' },
    { id: 'air',         nama: 'Air',                         harga: 0,     satuan: 'L' },
  ],

  // setiap grade: id, nama, warna tampilan, harga jual referensi /5L, basis (liter), komposisi (bahanId -> qty pada basis)
  grades: [
    {
      id: 'super', nama: 'CCP SUPER', warna: '#185FA5', warnaSoft: '#e6f1fb', basisLiter: 5,
      komposisi: [
        { bahanId: 'tex_super',   qty: 0.800 },
        { bahanId: 'las',         qty: 0.180 },
        { bahanId: 'amphitol',    qty: 0.120 },
        { bahanId: 'sulfat',      qty: 0.080 },
        { bahanId: 'garam',       qty: 0.150 },
        { bahanId: 'edta',        qty: 0.008 },
        { bahanId: 'jeruk_nipis', qty: 0.035 },
        { bahanId: 'warna',       qty: 0.015 },
        { bahanId: 'air',         qty: 3.612 },
      ]
    },
    {
      id: 'a', nama: 'CCP A', warna: '#3B6D11', warnaSoft: '#eaf3de', basisLiter: 5,
      komposisi: [
        { bahanId: 'tex_a',       qty: 0.700 },
        { bahanId: 'las',         qty: 0.150 },
        { bahanId: 'amphitol',    qty: 0.090 },
        { bahanId: 'sulfat',      qty: 0.090 },
        { bahanId: 'garam',       qty: 0.180 },
        { bahanId: 'edta',        qty: 0.006 },
        { bahanId: 'jeruk_nipis', qty: 0.028 },
        { bahanId: 'warna',       qty: 0.012 },
        { bahanId: 'air',         qty: 3.744 },
      ]
    },
    {
      id: 'b', nama: 'CCP B', warna: '#854F0B', warnaSoft: '#faeeda', basisLiter: 5,
      komposisi: [
        { bahanId: 'tex_n70',     qty: 0.550 },
        { bahanId: 'las',         qty: 0.120 },
        { bahanId: 'amphitol',    qty: 0.070 },
        { bahanId: 'sulfat',      qty: 0.100 },
        { bahanId: 'garam',       qty: 0.200 },
        { bahanId: 'edta',        qty: 0.005 },
        { bahanId: 'jeruk_nipis', qty: 0.022 },
        { bahanId: 'warna',       qty: 0.010 },
        { bahanId: 'air',         qty: 3.923 },
      ]
    },
    {
      id: 'vj', nama: 'CCP VJ', warna: '#4a3aa7', warnaSoft: '#ece9f9', basisLiter: 5,
      komposisi: [
        { bahanId: 'tex_china',   qty: 0.450 },
        { bahanId: 'las',         qty: 0.100 },
        { bahanId: 'amphitol',    qty: 0.055 },
        { bahanId: 'sulfat',      qty: 0.110 },
        { bahanId: 'garam',       qty: 0.230 },
        { bahanId: 'edta',        qty: 0.004 },
        { bahanId: 'jeruk_nipis', qty: 0.018 },
        { bahanId: 'warna',       qty: 0.008 },
        { bahanId: 'air',         qty: 4.025 },
      ]
    },
    {
      id: 'f', nama: 'CCP F', warna: '#b5491f', warnaSoft: '#f3e3d8', basisLiter: 5,
      komposisi: [
        { bahanId: 'tex_china',   qty: 0.360 },
        { bahanId: 'las',         qty: 0.080 },
        { bahanId: 'amphitol',    qty: 0.040 },
        { bahanId: 'sulfat',      qty: 0.120 },
        { bahanId: 'garam',       qty: 0.260 },
        { bahanId: 'edta',        qty: 0.003 },
        { bahanId: 'jeruk_nipis', qty: 0.015 },
        { bahanId: 'warna',       qty: 0.006 },
        { bahanId: 'air',         qty: 4.116 },
      ]
    },
    {
      id: 'c', nama: 'CCP C', warna: '#5F5E5A', warnaSoft: '#f1efe8', basisLiter: 5,
      komposisi: [
        { bahanId: 'tex_china',   qty: 0.280 },
        { bahanId: 'las',         qty: 0.060 },
        { bahanId: 'amphitol',    qty: 0.025 },
        { bahanId: 'sulfat',      qty: 0.130 },
        { bahanId: 'garam',       qty: 0.300 },
        { bahanId: 'edta',        qty: 0.002 },
        { bahanId: 'jeruk_nipis', qty: 0.012 },
        { bahanId: 'warna',       qty: 0.005 },
        { bahanId: 'air',         qty: 4.186 },
      ]
    },
  ],

  // kemasan default (bisa ditambah/diedit di admin)
  kemasan: [
    { id: '500ml', label: '500 ml', ml: 500 },
    { id: '1l',    label: '1 liter', ml: 1000 },
    { id: '1.5l',  label: '1.5 liter', ml: 1500 },
    { id: '5l',    label: '5 liter (jerigen)', ml: 5000 },
  ],

  // asumsi overhead (gaji, listrik, liter produksi/bulan)
  overhead: {
    gajiBulan: 1500000,
    listrikBulan: 300000,
    literBulan: 1000,
  },
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = deepClone(DEFAULT_DATA);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw);
    // basic shape guard — fallback to defaults if corrupted
    if (!parsed.bahan || !parsed.grades || !parsed.kemasan || !parsed.overhead) {
      throw new Error('Struktur data tidak lengkap');
    }
    return parsed;
  } catch (e) {
    console.error('Gagal memuat data, memakai default:', e);
    const fresh = deepClone(DEFAULT_DATA);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  const fresh = deepClone(DEFAULT_DATA);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function exportDataAsJSON(data) {
  return JSON.stringify(data, null, 2);
}

function importDataFromJSON(jsonString) {
  const parsed = JSON.parse(jsonString);
  if (!parsed.bahan || !parsed.grades || !parsed.kemasan || !parsed.overhead) {
    throw new Error('File JSON tidak sesuai format yang diharapkan.');
  }
  saveData(parsed);
  return parsed;
}

/* Helper lookup */
function bahanById(data, id) {
  return data.bahan.find(b => b.id === id);
}
function gradeById(data, id) {
  return data.grades.find(g => g.id === id);
}

/* Hitung HPP bahan baku per liter untuk satu grade, berdasar komposisi & harga bahan saat ini */
function hppPerLiter(data, grade) {
  let total = 0;
  grade.komposisi.forEach(item => {
    const b = bahanById(data, item.bahanId);
    if (b) total += item.qty * b.harga;
  });
  return total / grade.basisLiter;
}

/* Total qty basis (untuk validasi apakah komposisi grade = basisLiter) */
function totalQtyKomposisi(grade) {
  return grade.komposisi.reduce((sum, it) => sum + it.qty, 0);
}
