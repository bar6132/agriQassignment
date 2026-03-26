import { Layers } from 'lucide-react'
import SensorLayer from './SensorLayer.jsx'

export default function PileDetail({ pile }) {
  const problemSensorNumbers = new Set(
    pile.alerts.flatMap((a) => a.sensorNumbers)
  )

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mt-3 shadow-inner">
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <Layers className="w-5 h-5 text-gray-500" />
        <h3 className="text-lg font-bold text-gray-800">
          Sensor Map — {pile.name}
        </h3>
        <span className="text-sm text-gray-400">· 30 sensor balls · 3 layers</span>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-6 px-4 py-3 bg-white rounded-xl border border-gray-200 text-xs text-gray-600">
        <span className="font-semibold text-gray-500 uppercase tracking-wide text-[11px]">Legend:</span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full bg-green-500" /> OK
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full bg-amber-400" /> Warning
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full bg-amber-600 ring-2 ring-amber-400 ring-offset-1" /> Hotspot
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full bg-red-500" /> Critical
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full bg-gray-200 border border-dashed border-gray-400" /> Faulty
        </span>
        <span className="text-gray-400 hidden sm:inline">· Hover a sensor dot for details</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SensorLayer layer="top"    sensors={pile.sensors} problemSensorNumbers={problemSensorNumbers} />
        <SensorLayer layer="middle" sensors={pile.sensors} problemSensorNumbers={problemSensorNumbers} />
        <SensorLayer layer="bottom" sensors={pile.sensors} problemSensorNumbers={problemSensorNumbers} />
      </div>

      <p className="text-center text-xs text-gray-400 mt-4">
        Cell dimensions: {pile.dimensions} · Each layer contains 10 sensor balls
      </p>
    </div>
  )
}
