import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { FileText, FileSpreadsheet, Download, Calendar, TrendingDown } from 'lucide-react'
import { reports, reviewTrend, componentDistribution } from '../data/mockData.js'

const typeIcon = {
  PDF: { icon: FileText, cls: 'bg-red-50 text-red-600' },
  XLSX: { icon: FileSpreadsheet, cls: 'bg-emerald-50 text-emerald-600' },
  CSV: { icon: FileSpreadsheet, cls: 'bg-blue-50 text-blue-600' },
}

const issueTrend = [
  { bln: 'Des', isu: 1620 }, { bln: 'Jan', isu: 1510 }, { bln: 'Feb', isu: 1440 },
  { bln: 'Mar', isu: 1380 }, { bln: 'Apr', isu: 1402 }, { bln: 'Mei', isu: 1327 },
]

export default function Reports() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800">Tren Isu per Bulan</h3>
              <p className="text-sm text-slate-400">6 bulan terakhir</p>
            </div>
            <span className="badge bg-emerald-100 text-emerald-700"><TrendingDown size={12} /> -18% YoY</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={issueTrend} margin={{ left: -16, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="bln" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }} />
              <Line type="monotone" dataKey="isu" stroke="#3366ff" strokeWidth={3} dot={{ r: 4, fill: '#3366ff' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="mb-3 font-bold text-slate-800">Volume Pemrosesan Mingguan</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={reviewTrend} margin={{ left: -16, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="hari" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }} cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="diproses" fill="#3366ff" radius={[6, 6, 0, 0]} barSize={26} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h3 className="font-bold text-slate-800">Laporan Tersedia</h3>
          <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Calendar size={15} /> Buat Laporan Baru
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {reports.map((r, i) => {
            const v = typeIcon[r.tipe]
            return (
              <div key={i} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/60">
                <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${v.cls}`}>
                  <v.icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-700">{r.nama}</p>
                  <p className="text-xs text-slate-400">{r.menara} menara · {r.tgl} · {r.ukuran}</p>
                </div>
                <span className="badge bg-slate-100 text-slate-600">{r.tipe}</span>
                <button className="flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-brand-700">
                  <Download size={15} /> Unduh
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
