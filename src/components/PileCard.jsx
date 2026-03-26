import { Thermometer, Droplets, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'
import { getTempColorClass, getMoistureColorClass } from '../data/MockData.js'

const CARD_TOP_BORDER = {
  ok:       'border-t-4 border-t-green-500',
  warning:  'border-t-4 border-t-amber-500',
  critical: 'border-t-4 border-t-red-600',
  faulty:   'border-t-4 border-t-gray-400',
}
const CARD_BG = {
  ok:       'bg-white',
  warning:  'bg-white',
  critical: 'bg-red-50',
  faulty:   'bg-white',
}
const CARD_RING = {
  ok:       '',
  warning:  '',
  critical: 'ring-2 ring-red-300',
  faulty:   '',
}

export default function PileCard({ pile, selected, onClick }) {
  const border = CARD_TOP_BORDER[pile.status] ?? CARD_TOP_BORDER.ok
  const bg     = CARD_BG[pile.status]         ?? 'bg-white'
  const ring   = CARD_RING[pile.status]        ?? ''

  const problemSensorCount = pile.alerts.reduce((sum, a) => sum + a.sensorNumbers.length, 0)
  const problemSensorLabel = pile.alerts.map((a) => a.sensorLabel).join(', ')

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl shadow-md hover:shadow-xl
                  transition-all duration-200 cursor-pointer
                  ${border} ${bg} ${ring}
                  ${selected ? 'outline outline-2 outline-blue-500 outline-offset-2' : ''}`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{pile.name}</h3>
            <p className="text-xs text-gray-400">{pile.dimensions}</p>
          </div>
          <StatusBadge status={pile.status} />
        </div>

        <div className="flex gap-5 mt-4">
          <div className="flex items-center gap-2">
            <Thermometer className={`w-5 h-5 shrink-0 ${getTempColorClass(pile.avgTemp)}`} />
            <div>
              <p className="text-[11px] text-gray-400 leading-none">Avg Temp</p>
              <p className={`text-xl font-bold leading-tight ${getTempColorClass(pile.avgTemp)}`}>
                {pile.avgTemp}°C
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Droplets className={`w-5 h-5 shrink-0 ${getMoistureColorClass(pile.avgMoisture)}`} />
            <div>
              <p className="text-[11px] text-gray-400 leading-none">Avg Moisture</p>
              <p className={`text-xl font-bold leading-tight ${getMoistureColorClass(pile.avgMoisture)}`}>
                {pile.avgMoisture}%
              </p>
            </div>
          </div>
        </div>

        {problemSensorCount > 0 ? (
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-start gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-xs text-gray-500 leading-snug">
              <span className="font-semibold text-red-600">
                {problemSensorCount} sensor{problemSensorCount > 1 ? 's' : ''} need attention
              </span>
              {' — '}
              {problemSensorLabel}
            </p>
          </div>
        ) : (
          <div className="mt-4 pt-3 border-t border-gray-100">
            <p className="text-xs text-green-600 font-medium">All 30 sensors reporting normally</p>
          </div>
        )}

        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-blue-500">
          {selected ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {selected ? 'Hide sensor map' : 'View sensor map'}
        </div>
      </div>
    </button>
  )
}
