import { useState } from 'react'

// Full class-name literals — safe for Tailwind JIT
const DOT_CLASSES = {
  ok:              'bg-green-500 hover:scale-110 hover:ring-2 hover:ring-green-300',
  warning:         'bg-amber-400 hover:scale-110 hover:ring-2 hover:ring-amber-300',
  warning_hotspot: 'bg-amber-600 animate-pulse ring-2 ring-amber-400 ring-offset-2 hover:scale-110',
  critical:        'bg-red-500   hover:scale-110 hover:ring-2 hover:ring-red-300   animate-pulse',
  faulty:          'bg-gray-200  hover:scale-110 border-2 border-dashed border-gray-400',
}

const TOOLTIP_TEMP_COLOR = {
  ok:       'text-green-400',
  warning:  'text-amber-400',
  critical: 'text-red-400',
  faulty:   'text-gray-400',
}

function tempColor(temp) {
  if (temp === null) return 'text-gray-400'
  if (temp > 45)  return 'text-red-400'
  if (temp >= 30) return 'text-amber-400'
  return 'text-green-400'
}

function moistureColor(moisture) {
  if (moisture === null) return 'text-gray-400'
  if (moisture > 17)  return 'text-red-400'
  if (moisture >= 14) return 'text-amber-400'
  return 'text-green-400'
}

export default function SensorDot({ sensor, isHotspot = false }) {
  const [visible, setVisible] = useState(false)
  const styleKey = isHotspot && sensor.status === 'warning' ? 'warning_hotspot' : sensor.status
  const dotCls = DOT_CLASSES[styleKey] ?? DOT_CLASSES.ok

  return (
    <div className="relative flex flex-col items-center">
      <button
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold
                    cursor-pointer transition-transform select-none ${dotCls}`}
        aria-label={`${sensor.id}: ${sensor.faulty ? 'Faulty' : `${sensor.temp}°C / ${sensor.moisture}%`}`}
      >
        {sensor.faulty ? '?' : sensor.number}
      </button>

      <span className="mt-0.5 text-[10px] text-gray-400 leading-none">{sensor.id}</span>

      {visible && (
        <div
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50
                     bg-gray-900 text-white text-xs rounded-xl p-3 shadow-2xl
                     pointer-events-none whitespace-nowrap border border-gray-700"
        >
          <p className="font-bold text-sm mb-1 text-gray-100">
            {sensor.id}
            {isHotspot && (
              <span className="ml-2 text-[10px] font-bold bg-amber-500 text-white px-1.5 py-0.5 rounded uppercase tracking-wide">
                Hotspot
              </span>
            )}
          </p>
          {sensor.faulty ? (
            <p className="text-gray-400 italic">Sensor Fault — No Data</p>
          ) : (
            <>
              <p>
                Temp:{' '}
                <span className={`font-semibold ${tempColor(sensor.temp)}`}>
                  {sensor.temp}°C
                </span>
              </p>
              <p>
                Moisture:{' '}
                <span className={`font-semibold ${moistureColor(sensor.moisture)}`}>
                  {sensor.moisture}%
                </span>
              </p>
              <p className="mt-1 text-gray-400 capitalize">
                Status:{' '}
                <span className={`font-semibold ${TOOLTIP_TEMP_COLOR[sensor.status]}`}>
                  {sensor.status}
                </span>
              </p>
            </>
          )}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  )
}
