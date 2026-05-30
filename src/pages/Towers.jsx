import { useState } from 'react'
import { Search, Plus, MapPin, MoreVertical, RadioTower, Filter } from 'lucide-react'
import { towers, statusBadge } from '../data/mockData.js'

const filters = ['Semua', 'Selesai', 'Diproses', 'Perlu Tinjau', 'Bermasalah', 'Antrian']

function Skor({ skor }) {
  if (skor == null) return <span className="text-xs text-slate-400">—</span>
  const tone = skor >= 95 ? 'text-emerald-600' : skor >= 85 ? 'text-amber-600' : 'text-red-600'
  return <span className={`text-sm font-bold ${tone}`}>{skor}</span>
}

export default function Towers() {
  const [q, setQ] = useState('')
  const [f, setF] = useState('Semua')

  const rows = towers.filter((t) => {
    const matchQ = (t.nama + t.id + t.operator + t.lokasi).toLowerCase().includes(q.toLowerCase())
    const matchF = f === 'Semua' || t.status === f
    return matchQ && matchF
  })

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 sm:w-80">
          <Search size={16} className="text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari menara, lokasi, operator…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
        <button className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 hover:bg-brand-700">
          <Plus size={16} /> Tambah Menara
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Filter size={15} className="shrink-0 text-slate-400" />
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              f === x ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-semibold">Menara</th>
                <th className="px-3 py-3 font-semibold">Lokasi</th>
                <th className="px-3 py-3 font-semibold">Operator</th>
                <th className="px-3 py-3 font-semibold">Tipe / Tinggi</th>
                <th className="px-3 py-3 font-semibold">Foto</th>
                <th className="px-3 py-3 font-semibold">Isu</th>
                <th className="px-3 py-3 font-semibold">Skor</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-3 py-3 font-semibold">Review Terakhir</th>
                <th className="px-3 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {rows.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
                        <RadioTower size={16} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-700">{t.nama}</p>
                        <p className="text-xs text-slate-400">{t.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-slate-600">
                    <span className="flex items-center gap-1"><MapPin size={13} className="text-slate-400" /> {t.lokasi}</span>
                  </td>
                  <td className="px-3 py-3 text-slate-600">{t.operator}</td>
                  <td className="px-3 py-3 text-slate-600">{t.tipe} · {t.tinggi}m</td>
                  <td className="px-3 py-3 font-medium text-slate-700">{t.foto}</td>
                  <td className="px-3 py-3">
                    {t.isu > 0 ? <span className="badge bg-red-100 text-red-700">{t.isu}</span> : <span className="text-slate-400">0</span>}
                  </td>
                  <td className="px-3 py-3"><Skor skor={t.skor} /></td>
                  <td className="px-3 py-3"><span className={`badge ${statusBadge[t.status]}`}>{t.status}</span></td>
                  <td className="px-3 py-3 text-slate-500">{t.lastReview}</td>
                  <td className="px-3 py-3 text-right">
                    <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="py-12 text-center text-sm text-slate-400">Tidak ada menara yang cocok.</div>
        )}
        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
          <span>Menampilkan {rows.length} dari {towers.length} menara</span>
          <div className="flex gap-1">
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 hover:bg-slate-50">Sebelumnya</button>
            <button className="rounded-lg bg-brand-600 px-3 py-1.5 text-white">1</button>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 hover:bg-slate-50">2</button>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 hover:bg-slate-50">Berikutnya</button>
          </div>
        </div>
      </div>
    </div>
  )
}
