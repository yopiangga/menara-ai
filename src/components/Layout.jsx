import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, UploadCloud, ScanEye, RadioTower, FileBarChart2,
  Settings, Search, Bell, Menu, X, Cpu,
} from 'lucide-react'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/upload', label: 'Upload Foto', icon: UploadCloud },
  { to: '/review', label: 'Review AI', icon: ScanEye },
  { to: '/menara', label: 'Data Menara', icon: RadioTower },
  { to: '/laporan', label: 'Laporan', icon: FileBarChart2 },
  { to: '/pengaturan', label: 'Pengaturan', icon: Settings },
]

const titles = {
  '/': 'Dashboard Monitoring',
  '/upload': 'Upload Foto Massal',
  '/review': 'Review & Deteksi AI',
  '/menara': 'Manajemen Data Menara',
  '/laporan': 'Laporan & Export',
  '/pengaturan': 'Pengaturan Sistem',
}

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
          <RadioTower size={20} />
        </div>
        <div className="leading-tight">
          <div className="text-[15px] font-extrabold tracking-tight text-slate-800">MenaraVision</div>
          <div className="text-[11px] font-medium text-slate-400">AI Tower Review</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {nav.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                  : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <n.icon size={18} />
            {n.label}
          </NavLink>
        ))}
      </nav>

      <div className="m-3 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-4 text-white">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Cpu size={16} /> Model AI
        </div>
        <p className="mt-1 text-[11px] text-brand-100">YOLOv8 + LLM Vision aktif</p>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[96%] rounded-full bg-white" />
        </div>
        <div className="mt-1.5 text-[11px] text-brand-100">Akurasi 96.4%</div>
      </div>
    </div>
  )
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const title = titles[pathname] || 'MenaraVision'

  return (
    <div className="flex min-h-screen">
      {/* Sidebar desktop */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-white shadow-xl">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-4 text-slate-400">
              <X size={20} />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur lg:px-6">
          <button onClick={() => setOpen(true)} className="lg:hidden text-slate-600">
            <Menu size={22} />
          </button>
          <h1 className="text-lg font-bold text-slate-800">{title}</h1>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
              <Search size={16} className="text-slate-400" />
              <input
                placeholder="Cari menara, foto, isu…"
                className="w-44 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>
            <button className="relative grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
              <Bell size={18} />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">YP</div>
              <div className="hidden leading-tight sm:block">
                <div className="text-sm font-semibold text-slate-800">Yopi P.</div>
                <div className="text-[11px] text-slate-400">Supervisor</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
