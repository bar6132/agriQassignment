import { AlertTriangle, Thermometer, Droplets, ListChecks, Wrench, CheckCircle } from 'lucide-react'
import { ALL_ALERTS, STATUS } from '../data/MockData.js'
import StatusBadge from '../components/StatusBadge.jsx'

const HEADER_BG = {
  critical: 'bg-red-600',
  warning:  'bg-amber-500',
  faulty:   'bg-gray-600',
  ok:       'bg-green-600',
}
const ACTION_BOX = {
  critical: 'bg-red-50 border-red-200 text-red-900',
  warning:  'bg-amber-50 border-amber-200 text-amber-900',
  faulty:   'bg-gray-50 border-gray-200 text-gray-700',
  ok:       'bg-green-50 border-green-200 text-green-900',
}
const READING_COLOR = {
  critical: 'text-red-600',
  warning:  'text-amber-600',
  faulty:   'text-gray-400',
  ok:       'text-green-600',
}

export default function AlertsPage() {
  const criticalCount = ALL_ALERTS.filter((a) => a.severity === STATUS.CRITICAL).length
  const warningCount  = ALL_ALERTS.filter((a) => a.severity === STATUS.WARNING).length
  const faultyCount   = ALL_ALERTS.filter((a) => a.severity === STATUS.FAULTY).length

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <AlertTriangle className="w-7 h-7 text-red-600" />
            Active Alerts
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            {ALL_ALERTS.length} active alert{ALL_ALERTS.length !== 1 ? 's' : ''}
            {criticalCount > 0 && (
              <span className="text-red-600 font-semibold"> · {criticalCount} Critical</span>
            )}
            {warningCount > 0 && (
              <span className="text-amber-600 font-semibold"> · {warningCount} Warning</span>
            )}
            {faultyCount > 0 && (
              <span className="text-gray-500 font-semibold"> · {faultyCount} Fault</span>
            )}
            <span className="ml-2 text-gray-400">— sorted by priority</span>
          </p>
        </div>

        {ALL_ALERTS.length === 0 && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <p className="text-green-800 font-bold text-xl">All Clear</p>
            <p className="text-green-600 mt-1 text-sm">All piles are operating within safe parameters.</p>
          </div>
        )}

        <div className="flex flex-col gap-5">
          {ALL_ALERTS.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      </div>
    </div>
  )
}

function AlertCard({ alert }) {
  const headerBg  = HEADER_BG[alert.severity]  ?? HEADER_BG.warning
  const actionBox = ACTION_BOX[alert.severity] ?? ACTION_BOX.warning
  const readColor = READING_COLOR[alert.severity] ?? READING_COLOR.warning

  return (
    <article className="rounded-2xl shadow-md overflow-hidden border border-gray-200">

      <div className={`${headerBg} text-white px-5 py-4 flex items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span className="text-xl font-extrabold">{alert.pile.name}</span>
          </div>
          <p className="text-sm mt-0.5 opacity-90 font-medium">
            {alert.layer} &nbsp;·&nbsp; Sensors: {alert.sensorLabel}
          </p>
        </div>
        <StatusBadge status={alert.severity} size="lg" />
      </div>

      <div className="bg-white px-5 py-5">

        {alert.severity !== STATUS.FAULTY && (
          <div className="flex flex-wrap gap-5 mb-5 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center gap-2.5">
              <Thermometer className="w-6 h-6 text-gray-400 shrink-0" />
              <div>
                <p className="text-xs text-gray-400">Sensor Temperature</p>
                <p className={`text-2xl font-extrabold leading-tight ${readColor}`}>
                  {alert.readings.temp}°C
                </p>
                <p className="text-[11px] text-gray-400">
                  Threshold: &gt;45°C = Critical, 30–45°C = Warning
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Droplets className="w-6 h-6 text-gray-400 shrink-0" />
              <div>
                <p className="text-xs text-gray-400">Sensor Moisture</p>
                <p className={`text-2xl font-extrabold leading-tight ${readColor}`}>
                  {alert.readings.moisture}%
                </p>
                <p className="text-[11px] text-gray-400">
                  Threshold: &gt;17% = Critical, 14–17% = Warning
                </p>
              </div>
            </div>
          </div>
        )}

        <div className={`rounded-xl border p-4 ${actionBox}`}>
          <div className="flex items-center gap-2 mb-3">
            {alert.severity === STATUS.FAULTY ? (
              <Wrench className="w-4 h-4 shrink-0" />
            ) : (
              <ListChecks className="w-4 h-4 shrink-0" />
            )}
            <h4 className="font-bold text-sm uppercase tracking-wide">
              {alert.actionTitle}
            </h4>
          </div>

          <ol className="space-y-2">
            {alert.actionSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm leading-snug">
                <span className="font-bold shrink-0 opacity-60 mt-0.5">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  )
}
