// ============================================================
// MOCK DATA — prototype only (data dummy untuk demo ke klien)
// Pada produksi, data ini berasal dari API backend + model AI.
// ============================================================

export const kpis = {
  totalMenara: 248,
  fotoDireview: 12840,
  komponenTerdeteksi: 86412,
  isuDitemukan: 1327,
  akurasiModel: 96.4,
  fotoMenungguReview: 184,
}

// Tren review 7 hari terakhir
export const reviewTrend = [
  { hari: 'Sen', diproses: 1820, isu: 210 },
  { hari: 'Sel', diproses: 2040, isu: 188 },
  { hari: 'Rab', diproses: 1760, isu: 240 },
  { hari: 'Kam', diproses: 2210, isu: 175 },
  { hari: 'Jum', diproses: 2480, isu: 260 },
  { hari: 'Sab', diproses: 1380, isu: 96 },
  { hari: 'Min', diproses: 1150, isu: 158 },
]

// Distribusi komponen terdeteksi
export const componentDistribution = [
  { name: 'Antena RF', value: 28400, color: '#3366ff' },
  { name: 'RRU', value: 19600, color: '#22c55e' },
  { name: 'Microwave', value: 12800, color: '#f59e0b' },
  { name: 'Feeder/Kabel', value: 15200, color: '#a855f7' },
  { name: 'Lampu Aviasi', value: 6100, color: '#ef4444' },
  { name: 'Lainnya', value: 4312, color: '#64748b' },
]

// Status hasil review
export const statusDistribution = [
  { name: 'Lolos (OK)', value: 9740, color: '#22c55e' },
  { name: 'Perlu Tinjau', value: 1773, color: '#f59e0b' },
  { name: 'Bermasalah', value: 1327, color: '#ef4444' },
]

export const severityColors = {
  Tinggi: { bg: 'bg-red-100', text: 'text-red-700', dot: '#ef4444', ring: 'ring-red-500' },
  Sedang: { bg: 'bg-amber-100', text: 'text-amber-700', dot: '#f59e0b', ring: 'ring-amber-500' },
  Rendah: { bg: 'bg-sky-100', text: 'text-sky-700', dot: '#0ea5e9', ring: 'ring-sky-500' },
  OK: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: '#22c55e', ring: 'ring-emerald-500' },
}

export const statusBadge = {
  Selesai: 'bg-emerald-100 text-emerald-700',
  Diproses: 'bg-blue-100 text-blue-700',
  Antrian: 'bg-slate-100 text-slate-600',
  Bermasalah: 'bg-red-100 text-red-700',
  'Perlu Tinjau': 'bg-amber-100 text-amber-700',
}

// Daftar menara / site
export const towers = [
  { id: 'TWR-0291', nama: 'Menara Cibitung 4', operator: 'Telkomsel', lokasi: 'Bekasi, Jawa Barat', tinggi: 72, tipe: 'SST', foto: 64, isu: 3, status: 'Bermasalah', lastReview: '30 Mei 2026', skor: 78 },
  { id: 'TWR-0287', nama: 'Menara Gambir Pusat', operator: 'XL Axiata', lokasi: 'Jakarta Pusat', tinggi: 45, tipe: 'Monopole', foto: 38, isu: 0, status: 'Selesai', lastReview: '30 Mei 2026', skor: 99 },
  { id: 'TWR-0274', nama: 'Menara Dago Atas', operator: 'Indosat', lokasi: 'Bandung, Jawa Barat', tinggi: 60, tipe: 'SST', foto: 52, isu: 1, status: 'Perlu Tinjau', lastReview: '29 Mei 2026', skor: 91 },
  { id: 'TWR-0268', nama: 'Menara Gresik Industri', operator: 'Telkomsel', lokasi: 'Gresik, Jawa Timur', tinggi: 80, tipe: 'SST', foto: 71, isu: 2, status: 'Bermasalah', lastReview: '29 Mei 2026', skor: 84 },
  { id: 'TWR-0255', nama: 'Menara Sentul City', operator: 'Smartfren', lokasi: 'Bogor, Jawa Barat', tinggi: 42, tipe: 'Monopole', foto: 29, isu: 0, status: 'Diproses', lastReview: '28 Mei 2026', skor: 95 },
  { id: 'TWR-0241', nama: 'Menara Denpasar Timur', operator: 'Telkomsel', lokasi: 'Denpasar, Bali', tinggi: 55, tipe: 'SST', foto: 47, isu: 1, status: 'Perlu Tinjau', lastReview: '28 Mei 2026', skor: 88 },
  { id: 'TWR-0233', nama: 'Menara Medan Polonia', operator: 'XL Axiata', lokasi: 'Medan, Sumatera Utara', tinggi: 65, tipe: 'SST', foto: 0, isu: 0, status: 'Antrian', lastReview: '—', skor: null },
  { id: 'TWR-0228', nama: 'Menara Makassar Tol', operator: 'Indosat', lokasi: 'Makassar, Sulsel', tinggi: 50, tipe: 'Monopole', foto: 34, isu: 0, status: 'Selesai', lastReview: '27 Mei 2026', skor: 100 },
]

// Bounding box dinyatakan dalam persentase (x, y, w, h) relatif ke gambar.
export const reviewSamples = [
  {
    id: 'IMG-88421',
    tower: 'TWR-0291',
    towerNama: 'Menara Cibitung 4',
    file: 'cibitung4_top_north.jpg',
    waktu: '30 Mei 2026, 09:14',
    waktuProses: '2.1 dtk',
    skema: 'tower-a',
    status: 'Bermasalah',
    detections: [
      { label: 'Antena RF', conf: 0.98, severity: 'OK', x: 18, y: 16, w: 22, h: 30, catatan: 'Posisi & azimuth sesuai' },
      { label: 'RRU', conf: 0.95, severity: 'OK', x: 46, y: 30, w: 16, h: 18, catatan: 'Unit terpasang baik' },
      { label: 'Korosi/Karat', conf: 0.87, severity: 'Tinggi', x: 60, y: 54, w: 18, h: 20, catatan: 'Karat pada sambungan rangka — perlu perbaikan' },
      { label: 'Baut Hilang', conf: 0.76, severity: 'Sedang', x: 30, y: 62, w: 12, h: 12, catatan: '2 baut flange tidak terdeteksi' },
      { label: 'Feeder/Kabel', conf: 0.93, severity: 'Rendah', x: 70, y: 18, w: 14, h: 46, catatan: 'Cable tie longgar di 1 titik' },
    ],
  },
  {
    id: 'IMG-88410',
    tower: 'TWR-0287',
    towerNama: 'Menara Gambir Pusat',
    file: 'gambir_monopole_full.jpg',
    waktu: '30 Mei 2026, 08:52',
    waktuProses: '1.8 dtk',
    skema: 'tower-b',
    status: 'Selesai',
    detections: [
      { label: 'Antena RF', conf: 0.99, severity: 'OK', x: 38, y: 12, w: 26, h: 22, catatan: 'Konfigurasi 3-sektor lengkap' },
      { label: 'Microwave', conf: 0.96, severity: 'OK', x: 30, y: 36, w: 18, h: 18, catatan: 'Dish MW utuh' },
      { label: 'Lampu Aviasi', conf: 0.94, severity: 'OK', x: 46, y: 4, w: 10, h: 9, catatan: 'Lampu menyala' },
      { label: 'Grounding', conf: 0.9, severity: 'OK', x: 40, y: 78, w: 16, h: 14, catatan: 'Sistem pembumian terpasang' },
    ],
  },
  {
    id: 'IMG-88377',
    tower: 'TWR-0268',
    towerNama: 'Menara Gresik Industri',
    file: 'gresik_sst_east.jpg',
    waktu: '29 Mei 2026, 16:41',
    waktuProses: '2.4 dtk',
    skema: 'tower-a',
    status: 'Bermasalah',
    detections: [
      { label: 'Antena RF', conf: 0.97, severity: 'OK', x: 22, y: 14, w: 24, h: 26, catatan: 'OK' },
      { label: 'Lampu Aviasi Mati', conf: 0.82, severity: 'Tinggi', x: 50, y: 6, w: 12, h: 11, catatan: 'Lampu obstruction tidak menyala' },
      { label: 'RRU', conf: 0.91, severity: 'OK', x: 52, y: 40, w: 16, h: 18, catatan: 'OK' },
      { label: 'Korosi/Karat', conf: 0.79, severity: 'Sedang', x: 28, y: 66, w: 20, h: 18, catatan: 'Karat ringan pada kaki menara' },
    ],
  },
  {
    id: 'IMG-88366',
    tower: 'TWR-0274',
    towerNama: 'Menara Dago Atas',
    file: 'dago_sst_south.jpg',
    waktu: '29 Mei 2026, 14:08',
    waktuProses: '2.0 dtk',
    skema: 'tower-b',
    status: 'Perlu Tinjau',
    detections: [
      { label: 'Antena RF', conf: 0.98, severity: 'OK', x: 34, y: 14, w: 26, h: 24, catatan: 'OK' },
      { label: 'Microwave', conf: 0.72, severity: 'Sedang', x: 28, y: 40, w: 16, h: 16, catatan: 'Confidence rendah — perlu verifikasi manual' },
      { label: 'Feeder/Kabel', conf: 0.92, severity: 'OK', x: 60, y: 20, w: 12, h: 50, catatan: 'OK' },
    ],
  },
]

// Antrian upload (untuk halaman Upload)
export const uploadQueue = [
  { file: 'cibitung4_top_north.jpg', size: '4.2 MB', tower: 'TWR-0291', progress: 100, status: 'Selesai' },
  { file: 'cibitung4_mid_west.jpg', size: '3.8 MB', tower: 'TWR-0291', progress: 100, status: 'Selesai' },
  { file: 'gresik_sst_east.jpg', size: '5.1 MB', tower: 'TWR-0268', progress: 64, status: 'Diproses' },
  { file: 'gresik_grounding.jpg', size: '2.9 MB', tower: 'TWR-0268', progress: 38, status: 'Diproses' },
  { file: 'dago_climb_ladder.jpg', size: '3.3 MB', tower: 'TWR-0274', progress: 0, status: 'Antrian' },
  { file: 'dago_top_antenna.jpg', size: '4.7 MB', tower: 'TWR-0274', progress: 0, status: 'Antrian' },
]

// Aktivitas terbaru (dashboard)
export const recentActivity = [
  { teks: 'AI mendeteksi korosi tingkat tinggi di Menara Cibitung 4', waktu: '5 menit lalu', tipe: 'isu' },
  { teks: 'Batch 64 foto Menara Gresik selesai diproses', waktu: '22 menit lalu', tipe: 'proses' },
  { teks: 'Reviewer "Andi" menyetujui hasil Menara Gambir Pusat', waktu: '1 jam lalu', tipe: 'approve' },
  { teks: 'Lampu aviasi mati terdeteksi di Menara Gresik Industri', waktu: '2 jam lalu', tipe: 'isu' },
  { teks: 'Upload massal 120 foto dimulai oleh tim survei', waktu: '3 jam lalu', tipe: 'upload' },
]

export const reports = [
  { nama: 'Laporan Inspeksi Bulanan — Mei 2026', tipe: 'PDF', menara: 248, tgl: '30 Mei 2026', ukuran: '12.4 MB' },
  { nama: 'Ringkasan Isu Korosi Regional Jawa Barat', tipe: 'XLSX', menara: 86, tgl: '28 Mei 2026', ukuran: '3.1 MB' },
  { nama: 'Audit Lampu Aviasi Q2 2026', tipe: 'PDF', menara: 142, tgl: '25 Mei 2026', ukuran: '8.7 MB' },
  { nama: 'Export Data Mentah Deteksi AI', tipe: 'CSV', menara: 248, tgl: '24 Mei 2026', ukuran: '28.9 MB' },
]
