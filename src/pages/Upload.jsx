import { useState } from 'react'
import { UploadCloud, FileImage, CheckCircle2, Loader2, Clock, X, FolderUp, Sparkles } from 'lucide-react'
import { uploadQueue as initialQueue, towers, statusBadge } from '../data/mockData.js'

const statusIcon = {
  Selesai: <CheckCircle2 size={16} className="text-emerald-500" />,
  Diproses: <Loader2 size={16} className="animate-spin text-blue-500" />,
  Antrian: <Clock size={16} className="text-slate-400" />,
}

export default function Upload() {
  const [queue, setQueue] = useState(initialQueue)
  const [tower, setTower] = useState(towers[0].id)
  const [drag, setDrag] = useState(false)

  // Simulasi penambahan file (prototype) — pada produksi pakai file picker asli.
  const addDummy = () => {
    const names = ['top_antenna', 'mid_section', 'grounding', 'feeder_run', 'aviation_light', 'base_foundation']
    const pick = names[queue.length % names.length]
    setQueue((q) => [
      { file: `${tower.toLowerCase()}_${pick}.jpg`, size: `${(2 + Math.round(Math.random() * 30) / 10).toFixed(1)} MB`, tower, progress: 0, status: 'Antrian' },
      ...q,
    ])
  }

  const done = queue.filter((q) => q.status === 'Selesai').length

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div className="space-y-5 xl:col-span-2">
        {/* Dropzone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); addDummy() }}
          className={`card flex flex-col items-center justify-center border-2 border-dashed p-10 text-center transition-colors ${
            drag ? 'border-brand-500 bg-brand-50' : 'border-slate-300'
          }`}
        >
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            <UploadCloud size={30} />
          </div>
          <h3 className="mt-4 text-lg font-bold text-slate-800">Tarik & lepas foto menara di sini</h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Mendukung upload massal hingga ribuan foto sekaligus (JPG, PNG, HEIC). Setiap foto otomatis masuk antrian deteksi AI.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button onClick={addDummy} className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 hover:bg-brand-700">
              <FileImage size={16} /> Pilih Foto
            </button>
            <button onClick={addDummy} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              <FolderUp size={16} /> Pilih Folder
            </button>
          </div>
          <p className="mt-3 text-xs text-slate-400">* Demo: klik tombol mana pun untuk mensimulasikan penambahan foto.</p>
        </div>

        {/* Queue */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h3 className="font-bold text-slate-800">Antrian Upload</h3>
            <span className="text-sm text-slate-500">{done}/{queue.length} selesai</span>
          </div>
          <div className="divide-y divide-slate-100">
            {queue.map((q, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500">
                  <FileImage size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-slate-700">{q.file}</p>
                    <span className="shrink-0 text-xs text-slate-400">{q.size}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all ${q.status === 'Selesai' ? 'bg-emerald-500' : 'bg-brand-500'}`}
                        style={{ width: `${q.progress}%` }}
                      />
                    </div>
                    <span className="w-9 shrink-0 text-right text-xs font-medium text-slate-500">{q.progress}%</span>
                  </div>
                </div>
                <div className="flex w-24 shrink-0 items-center justify-end gap-1.5 text-xs font-medium text-slate-500">
                  {statusIcon[q.status]} {q.status}
                </div>
                <button onClick={() => setQueue((s) => s.filter((_, idx) => idx !== i))} className="text-slate-300 hover:text-red-500">
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Side panel */}
      <div className="space-y-5">
        <div className="card p-5">
          <h3 className="font-bold text-slate-800">Detail Batch</h3>
          <p className="mb-4 text-sm text-slate-400">Atur metadata sebelum diproses AI</p>

          <label className="mb-1 block text-sm font-medium text-slate-600">Tautkan ke Menara</label>
          <select
            value={tower}
            onChange={(e) => setTower(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          >
            {towers.map((t) => <option key={t.id} value={t.id}>{t.id} — {t.nama}</option>)}
          </select>

          <label className="mb-1 mt-4 block text-sm font-medium text-slate-600">Skema Inspeksi</label>
          <select className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
            <option>Inspeksi Rutin (default)</option>
            <option>Audit Struktur Lengkap</option>
            <option>Cek Lampu Aviasi</option>
            <option>Verifikasi Pasca-Perbaikan</option>
          </select>

          <label className="mb-1 mt-4 flex items-center gap-2 text-sm font-medium text-slate-600">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-brand-600" />
            Jalankan deteksi AI otomatis
          </label>
          <label className="mb-1 mt-2 flex items-center gap-2 text-sm font-medium text-slate-600">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-brand-600" />
            Buat laporan ringkasan
          </label>

          <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 hover:bg-brand-700">
            <Sparkles size={16} /> Proses dengan AI
          </button>
        </div>

        <div className="card bg-gradient-to-br from-slate-800 to-slate-900 p-5 text-white">
          <h3 className="flex items-center gap-2 font-bold"><Sparkles size={16} className="text-brand-300" /> Pipeline AI</h3>
          <ol className="mt-3 space-y-3 text-sm">
            {['Upload & validasi foto', 'Pra-proses (OpenCV)', 'Deteksi objek (YOLOv8)', 'Analisis kondisi (LLM Vision)', 'Simpan hasil & laporan'].map((s, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15 text-xs font-bold">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
