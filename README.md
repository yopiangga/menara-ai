# MenaraVision — Prototype Sistem Otomatisasi Review Foto Menara (AI)

Prototype **frontend** untuk demo ke klien. Dibangun dengan **React + Vite + Tailwind CSS**.
Seluruh data masih **dummy** (mock) — tujuannya menunjukkan alur & tampilan sebelum penawaran final.

## Fitur yang didemokan
Sesuai brief klien (`deskripsi.pdf`):

| Brief klien | Halaman prototype |
|---|---|
| Upload foto secara massal | **Upload Foto** — drag & drop, antrian, progress, metadata batch |
| Deteksi komponen otomatis berbasis AI | **Review AI** — foto menara + bounding box deteksi, confidence score, ringkasan LLM Vision |
| Dashboard monitoring & laporan | **Dashboard** + **Laporan** — KPI, grafik tren, export PDF/XLSX/CSV |
| Manajemen data & hasil review | **Data Menara** — tabel, filter, pencarian, skor kondisi |

> Catatan: ilustrasi menara dibuat berbasis SVG sebagai pengganti foto asli. Pada produksi diganti foto hasil upload tim survei, dan bounding box berasal dari model AI sungguhan (YOLOv8/OpenCV + LLM Vision).

## Cara menjalankan
```bash
npm install
npm run dev      # buka http://localhost:5173
```

Build untuk demo offline / hosting:
```bash
npm run build
npm run preview
```

## Struktur
```
src/
  components/   Layout, Sidebar/Topbar, StatCard, DetectionViewer, TowerSvg
  pages/        Dashboard, Upload, Review, Towers, Reports, Settings
  data/         mockData.js  (semua data dummy terpusat di sini)
```

## Stack
React 18 · Vite 5 · Tailwind CSS 3 · React Router 6 · Recharts · lucide-react
