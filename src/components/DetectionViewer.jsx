import { useState } from 'react'
import TowerSvg from './TowerSvg.jsx'
import { severityColors } from '../data/mockData.js'

// Menampilkan "foto" menara dengan overlay bounding box hasil deteksi AI.
export default function DetectionViewer({ sample, showBoxes = true }) {
  const [hover, setHover] = useState(null)

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <TowerSvg skema={sample.skema} />

      {showBoxes &&
        sample.detections.map((d, i) => {
          const c = severityColors[d.severity] || severityColors.OK
          const active = hover === i
          return (
            <div
              key={i}
              className="group absolute cursor-pointer transition-all"
              style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%` }}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <div
                className="h-full w-full rounded-md border-2 transition-all"
                style={{
                  borderColor: c.dot,
                  backgroundColor: active ? `${c.dot}22` : 'transparent',
                  boxShadow: active ? `0 0 0 2px ${c.dot}55` : 'none',
                }}
              />
              <span
                className="absolute -top-5 left-0 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold text-white shadow"
                style={{ backgroundColor: c.dot }}
              >
                {d.label} · {Math.round(d.conf * 100)}%
              </span>
            </div>
          )
        })}

      {/* keterangan saat hover */}
      {hover !== null && sample.detections[hover] && (
        <div className="absolute bottom-2 left-2 right-2 rounded-lg bg-slate-900/90 px-3 py-2 text-xs text-white backdrop-blur">
          <span className="font-semibold">{sample.detections[hover].label}</span>
          {' — '}
          {sample.detections[hover].catatan}
        </div>
      )}

      {/* label live AI */}
      <div className="absolute right-2 top-2 flex items-center gap-1.5 rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        AI Vision · {sample.detections.length} objek
      </div>
    </div>
  )
}
