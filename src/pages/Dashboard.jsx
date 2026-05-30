import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { Link } from 'react-router-dom'
import {
  RadioTower, Images, ScanEye, AlertTriangle, Target, Clock,
  AlertCircle, CheckCircle2, UploadCloud, Cpu, ArrowRight,
} from 'lucide-react'
import StatCard from '../components/StatCard.jsx'
import {
  kpis, reviewTrend, componentDistribution, statusDistribution,
  recentActivity, towers, statusBadge,
} from '../data/mockData.js'

const fmt = (n) => n.toLocaleString('id-ID')

const activityIcon = {
  isu: { icon: AlertCircle, cls: 'bg-red-50 text-red-600' },
  proses: { icon: Cpu, cls: 'bg-blue-50 text-blue-600' },
  approve: { icon: CheckCircle2, cls: 'bg-emerald-50 text-emerald-600' },
  upload: { icon: UploadCloud, cls: 'bg-purple-50 text-purple-600' },
}

export default function Dashboard() {
  return (
    <div className="space-y-5">
      {/* KPI */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={RadioTower} label="Total Menara" value={fmt(kpis.totalMenara)} trend={4} tone="brand" />
        <StatCard icon={Images} label="Foto Direview" value={fmt(kpis.fotoDireview)} trend={12} tone="purple" />
        <StatCard icon={ScanEye} label="Komponen Terdeteksi" value={fmt(kpis.komponenTerdeteksi)} trend={9} tone="green" />
        <StatCard icon={AlertTriangle} label="Isu Ditemukan" value={fmt(kpis.isuDitemukan)} trend={-3} tone="red" />
        <StatCard icon={Target} label="Akurasi Model" value={`${kpis.akurasiModel}%`} trend={1} tone="amber" />
        <StatCard icon={Clock} label="Menunggu Review" value={fmt(kpis.fotoMenungguReview)} sub="foto dalam antrian" tone="brand" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800">Tren Pemrosesan Foto</h3>
              <p className="text-sm text-slate-400">7 hari terakhir</p>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand-500" />Diproses</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-red-400" />Isu</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={reviewTrend} margin={{ left: -18, right: 8 }}>
              <defs>
                <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3366ff" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#3366ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="hari" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }} />
              <Area type="monotone" dataKey="diproses" stroke="#3366ff" strokeWidth={2.5} fill="url(#gd)" />
              <Area type="monotone" dataKey="isu" stroke="#ef4444" strokeWidth={2.5} fill="url(#gi)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-bold text-slate-800">Status Hasil Review</h3>
          <p className="text-sm text-slate-400">Distribusi seluruh foto</p>
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={statusDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {statusDistribution.map((s, i) => <Cell key={i} fill={s.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2">
            {statusDistribution.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-semibold text-slate-800">{fmt(s.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5">
          <h3 className="mb-3 font-bold text-slate-800">Komponen Terdeteksi</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={componentDistribution} layout="vertical" margin={{ left: 22 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={86} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }} cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
                {componentDistribution.map((c, i) => <Cell key={i} fill={c.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="mb-3 font-bold text-slate-800">Aktivitas Terbaru</h3>
          <div className="space-y-3.5">
            {recentActivity.map((a, i) => {
              const v = activityIcon[a.tipe]
              return (
                <div key={i} className="flex gap-3">
                  <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${v.cls}`}>
                    <v.icon size={15} />
                  </div>
                  <div>
                    <p className="text-sm leading-snug text-slate-700">{a.teks}</p>
                    <p className="text-xs text-slate-400">{a.waktu}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Menara Perlu Perhatian</h3>
            <Link to="/menara" className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline">
              Semua <ArrowRight size={13} />
            </Link>
          </div>
          <div className="space-y-2.5">
            {towers.filter((t) => t.isu > 0).slice(0, 5).map((t) => (
              <div key={t.id} className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-700">{t.nama}</p>
                  <p className="text-xs text-slate-400">{t.id} · {t.operator}</p>
                </div>
                <span className={`badge ${statusBadge[t.status]}`}>{t.isu} isu</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
