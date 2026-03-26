import SensorDot from './SensorDot.jsx'
import { STATUS } from '../data/MockData.js'

const LAYER_META = {
  top:    { label: 'Top Layer',    range: 'S21 – S30', accent: 'border-violet-400', badge: 'bg-violet-100 text-violet-700' },
  middle: { label: 'Middle Layer', range: 'S11 – S20', accent: 'border-sky-400',    badge: 'bg-sky-100 text-sky-700'       },
  bottom: { label: 'Bottom Layer', range: 'S01 – S10', accent: 'border-orange-400', badge: 'bg-orange-100 text-orange-700' },
}

export default function SensorLayer({ layer, sensors, problemSensorNumbers = new Set() }) {
  const meta = LAYER_META[layer]
  const layerSensors = sensors.filter((s) => s.layer === layer)

  const row1 = layerSensors.slice(0, 5)
  const row2 = layerSensors.slice(5, 10)

  const criticalCount = layerSensors.filter((s) => s.status === STATUS.CRITICAL).length
  const warningCount  = layerSensors.filter((s) => s.status === STATUS.WARNING).length
  const faultyCount   = layerSensors.filter((s) => s.status === STATUS.FAULTY).length
  const problemCount  = criticalCount + warningCount + faultyCount

  return (
    <div className={`border-l-4 ${meta.accent} bg-white rounded-xl p-4 shadow-sm`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${meta.badge}`}>
            {meta.label}
          </span>
          <p className="text-xs text-gray-400 mt-1">{meta.range} · 10 sensors</p>
        </div>

        {problemCount > 0 ? (
          <div className="text-right">
            {criticalCount > 0 && (
              <p className="text-xs font-bold text-red-600">
                {criticalCount} Critical
              </p>
            )}
            {warningCount > 0 && (
              <p className="text-xs font-bold text-amber-600">
                {warningCount} Warning
              </p>
            )}
            {faultyCount > 0 && (
              <p className="text-xs font-bold text-gray-500">
                {faultyCount} Fault
              </p>
            )}
          </div>
        ) : (
          <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
            All Clear
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex gap-2 justify-center">
          {row1.map((s) => <SensorDot key={s.id} sensor={s} isHotspot={problemSensorNumbers.has(s.number)} />)}
        </div>
        <div className="flex gap-2 justify-center">
          {row2.map((s) => <SensorDot key={s.id} sensor={s} isHotspot={problemSensorNumbers.has(s.number)} />)}
        </div>
      </div>

      <p className="text-center text-[10px] text-gray-300 mt-3 tracking-wider">
        ← 50 m →
      </p>
    </div>
  )
}
