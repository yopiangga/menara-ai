import { useState } from 'react'
import {
  ScanEye, Eye, EyeOff, CheckCircle2, XCircle, RotateCw, ChevronRight, Clock, Layers,
} from 'lucide-react'
import DetectionViewer from '../components/DetectionViewer.jsx'
import { reviewSamples, severityColors, statusBadge } from '../data/mockData.js'

export default function Review() {
  const [active, setActive] = useState(0)
  const [showBoxes, setShowBoxes] = useState(true)
  const sample = reviewSamples[active]

  const issues = sample.detections.filter((d) => d.severity !== 'OK')

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      {/* Galeri foto */}
      <div className="card p-3 xl:col-span-3">
        <div className="flex items-center gap-2 px-2 py-2 text-sm font-bold text-slate-700">
          <Layers size={16} /> Antrian Foto ({reviewSamples.length})
        </div>
        <div className="space-y-2">
          {reviewSamples.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setActive(i)}
              className={`flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-colors ${
                i === active ? 'border-brand-300 bg-brand-50' : 'border-transparent hover:bg-slate-50'
              }`}
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 text-slate-400">
                <ScanEye size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-700">{s.towerNama}</p>
                <p className="truncate text-xs text-slate-400">{s.file}</p>
              </div>
              <span className={`badge ${statusBadge[s.status]}`}>{s.status}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Viewer */}
      <div className="card p-5 xl:col-span-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800">{sample.file}</h3>
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <Clock size={12} /> {sample.waktu} · diproses {sample.waktuProses}
            </p>
          </div>
          <button
            onClick={() => setShowBoxes((v) => !v)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            {showBoxes ? <EyeOff size={14} /> : <Eye size={14} />}
            {showBoxes ? 'Sembunyikan Box' : 'Tampilkan Box'}
          </button>
        </div>

        <DetectionViewer sample={sample} showBoxes={showBoxes} />

        <div className="mt-4 grid grid-cols-3 gap-3">
          <button className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">
            <CheckCircle2 size={16} /> Setujui
          </button>
          <button className="flex items-center justify-center gap-2 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
            <XCircle size={16} /> Tolak
          </button>
          <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <RotateCw size={16} /> Re-scan
          </button>
        </div>
      </div>

      {/* Panel hasil deteksi */}
      <div className="space-y-5 xl:col-span-4">
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Hasil Deteksi AI</h3>
            <span className="badge bg-brand-50 text-brand-700">{sample.detections.length} objek</span>
          </div>
          <div className="space-y-2">
            {sample.detections.map((d, i) => {
              const c = severityColors[d.severity] || severityColors.OK
              return (
                <div key={i} className="rounded-xl border border-slate-100 p-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.dot }} />
                      {d.label}
                    </span>
                    <span className={`badge ${c.bg} ${c.text}`}>{d.severity}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{d.catatan}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-brand-500" style={{ width: `${d.conf * 100}%` }} />
                    </div>
                    <span className="w-10 text-right text-xs font-semibold text-slate-500">{Math.round(d.conf * 100)}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-2 font-bold text-slate-800">Ringkasan LLM Vision</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Terdeteksi <b>{sample.detections.length} komponen</b> pada {sample.towerNama}.
            {issues.length > 0 ? (
              <> Ditemukan <b className="text-red-600">{issues.length} potensi isu</b> yang perlu ditindaklanjuti, termasuk{' '}
                {issues.map((d) => d.label.toLowerCase()).join(', ')}. Rekomendasi: jadwalkan inspeksi lapangan.</>
            ) : (
              <> Seluruh komponen dalam kondisi baik. Tidak ditemukan anomali signifikan.</>
            )}
          </p>
          <button className="mt-3 flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
            Lihat laporan lengkap <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
