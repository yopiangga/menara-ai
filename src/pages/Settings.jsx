import { Cpu, Bell, Users, ShieldCheck, Sliders } from 'lucide-react'

function Toggle({ on = false }) {
  return (
    <div className={`relative h-6 w-11 rounded-full transition-colors ${on ? 'bg-brand-600' : 'bg-slate-200'}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </div>
  )
}

function Row({ title, desc, on }) {
  return (
    <div className="flex items-center justify-between py-3.5">
      <div>
        <p className="text-sm font-semibold text-slate-700">{title}</p>
        <p className="text-xs text-slate-400">{desc}</p>
      </div>
      <Toggle on={on} />
    </div>
  )
}

export default function SettingsPage() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <div className="card p-5">
        <h3 className="flex items-center gap-2 font-bold text-slate-800"><Cpu size={18} className="text-brand-600" /> Model AI</h3>
        <div className="mt-2 divide-y divide-slate-100">
          <div className="py-3.5">
            <p className="mb-1 text-sm font-semibold text-slate-700">Model deteksi</p>
            <select className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
              <option>YOLOv8-L + LLM Vision (akurasi tinggi)</option>
              <option>YOLOv8-M (seimbang)</option>
              <option>YOLOv8-N (cepat)</option>
            </select>
          </div>
          <div className="py-3.5">
            <div className="mb-1 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700">Ambang confidence</p>
              <span className="text-sm font-bold text-brand-600">75%</span>
            </div>
            <input type="range" defaultValue={75} className="w-full accent-brand-600" />
          </div>
          <Row title="Analisis kondisi via LLM Vision" desc="Deteksi korosi, kerusakan, lampu mati" on />
          <Row title="Re-scan otomatis foto gagal" desc="Ulang proses jika kualitas rendah" on />
        </div>
      </div>

      <div className="card p-5">
        <h3 className="flex items-center gap-2 font-bold text-slate-800"><Bell size={18} className="text-brand-600" /> Notifikasi</h3>
        <div className="mt-2 divide-y divide-slate-100">
          <Row title="Isu tingkat tinggi" desc="Email saat korosi/kerusakan terdeteksi" on />
          <Row title="Batch selesai diproses" desc="Notifikasi setelah upload massal selesai" on />
          <Row title="Ringkasan harian" desc="Rekap hasil review setiap pagi" />
          <Row title="Laporan mingguan otomatis" desc="Kirim PDF setiap Senin" on />
        </div>
      </div>

      <div className="card p-5">
        <h3 className="flex items-center gap-2 font-bold text-slate-800"><Users size={18} className="text-brand-600" /> Tim & Akses</h3>
        <div className="mt-3 space-y-2.5">
          {[
            { n: 'Yopi P.', r: 'Supervisor', i: 'YP' },
            { n: 'Andi Saputra', r: 'Reviewer', i: 'AS' },
            { n: 'Tim Survei Lapangan', r: 'Uploader', i: 'TS' },
          ].map((m) => (
            <div key={m.n} className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{m.i}</div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">{m.n}</p>
                  <p className="text-xs text-slate-400">{m.r}</p>
                </div>
              </div>
              <button className="text-xs font-semibold text-brand-600 hover:underline">Kelola</button>
            </div>
          ))}
          <button className="w-full rounded-xl border border-dashed border-slate-300 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-50">
            + Undang anggota tim
          </button>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="flex items-center gap-2 font-bold text-slate-800"><ShieldCheck size={18} className="text-brand-600" /> Sistem & Integrasi</h3>
        <div className="mt-2 divide-y divide-slate-100">
          <Row title="API Webhook" desc="Kirim hasil deteksi ke sistem eksternal" on />
          <Row title="Sinkronisasi GIS / peta menara" desc="Integrasi koordinat lokasi" />
          <Row title="Penyimpanan cloud (S3)" desc="Backup foto otomatis" on />
          <div className="flex items-center gap-2 pt-3.5 text-xs text-slate-400">
            <Sliders size={13} /> Versi sistem 0.1.0 — prototype demo
          </div>
        </div>
      </div>
    </div>
  )
}
