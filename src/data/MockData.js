export const STATUS = {
  OK: 'ok',
  WARNING: 'warning',
  CRITICAL: 'critical',
  FAULTY: 'faulty',
}

export function getTempStatus(temp) {
  if (temp === null || temp === undefined) return STATUS.FAULTY
  if (temp < 30) return STATUS.OK
  if (temp <= 45) return STATUS.WARNING
  return STATUS.CRITICAL
}

export function getMoistureStatus(moisture) {
  if (moisture === null || moisture === undefined) return STATUS.FAULTY
  if (moisture < 14) return STATUS.OK
  if (moisture <= 17) return STATUS.WARNING
  return STATUS.CRITICAL
}

export function getTempColorClass(temp) {
  if (temp === null) return 'text-gray-400'
  if (temp > 45)  return 'text-red-600'
  if (temp >= 30) return 'text-amber-600'
  return 'text-green-600'
}

export function getMoistureColorClass(moisture) {
  if (moisture === null) return 'text-gray-400'
  if (moisture > 17)  return 'text-red-600'
  if (moisture >= 14) return 'text-amber-600'
  return 'text-green-600'
}

function worstStatus(a, b) {
  const order = [STATUS.CRITICAL, STATUS.FAULTY, STATUS.WARNING, STATUS.OK]
  return order[Math.min(order.indexOf(a), order.indexOf(b))]
}

function makeSensor(number, temp, moisture, faulty = false) {
  const status = faulty
    ? STATUS.FAULTY
    : worstStatus(getTempStatus(temp), getMoistureStatus(moisture))
  return {
    id: `S${String(number).padStart(2, '0')}`,
    number,
    layer: number <= 10 ? 'bottom' : number <= 20 ? 'middle' : 'top',
    temp: faulty ? null : temp,
    moisture: faulty ? null : moisture,
    faulty,
    status,
  }
}

/**
 * @param {number} defaultTemp
 * @param {number} defaultMoisture
 * @param {Record<number, {temp?: number, moisture?: number, faulty?: boolean}>} overrides
 */
function buildSensors(defaultTemp, defaultMoisture, overrides = {}) {
  return Array.from({ length: 30 }, (_, i) => {
    const n = i + 1
    const o = overrides[n]
    if (!o) return makeSensor(n, defaultTemp, defaultMoisture)
    if (o.faulty) return makeSensor(n, null, null, true)
    return makeSensor(n, o.temp ?? defaultTemp, o.moisture ?? defaultMoisture)
  })
}

export const PILES = [
  {
    id: 'north',
    name: 'Emek North',
    status: STATUS.OK,
    avgTemp: 21.0,
    avgMoisture: 12.5,
    dimensions: '50m × 25m × 10m',
    sensors: buildSensors(21.0, 12.5),
    alerts: [],
  },
  {
    id: 'south',
    name: 'Emek South',
    status: STATUS.WARNING,
    avgTemp: 28.0,
    avgMoisture: 13.2,
    dimensions: '50m × 25m × 10m',
    sensors: buildSensors(28.0, 13.2, {
      1: { temp: 44.0, moisture: 16.1 },
      2: { temp: 44.0, moisture: 16.1 },
      3: { temp: 44.0, moisture: 16.1 },
      4: { temp: 44.0, moisture: 16.1 },
    }),
    alerts: [
      {
        id: 'south-1',
        severity: STATUS.WARNING,
        sensorLabel: 'S01 to S04',
        sensorNumbers: [1, 2, 3, 4],
        layer: 'Bottom Layer',
        readings: { temp: 44.0, moisture: 16.1 },
        actionTitle: 'Ventilate & Monitor',
        actionSteps: [
          'Check ventilation ducts at the bottom of the pile for blockages or damage.',
          'Activate drying fans for the bottom section of Emek South.',
          'Record S01–S04 temperature every hour to track trend direction.',
          'If any sensor exceeds 45°C, escalate immediately to the Critical protocol.',
        ],
      },
    ],
  },
  {
    id: 'east',
    name: 'Emek East',
    status: STATUS.CRITICAL,
    avgTemp: 26.0,
    avgMoisture: 13.0,
    dimensions: '50m × 25m × 10m',
    sensors: buildSensors(26.0, 13.0, {
      11: { temp: 51.0, moisture: 18.4 },
      12: { temp: 51.0, moisture: 18.4 },
      13: { temp: 51.0, moisture: 18.4 },
      14: { temp: 51.0, moisture: 18.4 },
      15: { temp: 51.0, moisture: 18.4 },
      28: { faulty: true },
    }),
    alerts: [
      {
        id: 'east-1',
        severity: STATUS.CRITICAL,
        sensorLabel: 'S11 to S15',
        sensorNumbers: [11, 12, 13, 14, 15],
        layer: 'Middle Layer',
        readings: { temp: 51.0, moisture: 18.4 },
        actionTitle: 'IMMEDIATE ACTION REQUIRED',
        actionSteps: [
          'STOP all grain intake to Emek East immediately.',
          'Activate ALL cooling and drying fans at maximum capacity right now.',
          'Dispatch a technician to physically inspect the middle layer (S11–S15 zone).',
          'Assess the need for emergency grain transfer to prevent spontaneous combustion or total spoilage.',
          'Alert the site manager and begin a formal incident log.',
        ],
      },
      {
        id: 'east-2',
        severity: STATUS.FAULTY,
        sensorLabel: 'S28',
        sensorNumbers: [28],
        layer: 'Top Layer',
        readings: { temp: null, moisture: null },
        actionTitle: 'Sensor Fault — Inspect Hardware',
        actionSteps: [
          'Sensor S28 (Top Layer) is transmitting no data — its area is unmonitored.',
          'Dispatch a technician to check S28 for physical damage, disconnection, or water ingress.',
          'Do not rely on Top Layer readings until S28 is repaired or replaced.',
        ],
      },
    ],
  },
  {
    id: 'west',
    name: 'Emek West',
    status: STATUS.WARNING,
    avgTemp: 35.0,
    avgMoisture: 14.8,
    dimensions: '50m × 25m × 10m',
    sensors: buildSensors(35.0, 14.8, {
      6: { temp: 39.0, moisture: 16.2 },
      7: { temp: 39.0, moisture: 16.2 },
      8: { temp: 39.0, moisture: 16.2 },
    }),
    alerts: [
      {
        id: 'west-1',
        severity: STATUS.WARNING,
        sensorLabel: 'S06 to S08',
        sensorNumbers: [6, 7, 8],
        layer: 'Bottom Layer',
        readings: { temp: 39.0, moisture: 16.2 },
        actionTitle: 'Increase Airflow & Monitor',
        actionSteps: [
          'Increase ventilation airflow across the entire bottom section of Emek West.',
          'Inspect the S06–S08 area for moisture leaks, water ingress, or poor airflow.',
          'Schedule a physical inspection within the next 24 hours.',
          'Watch closely — if any reading crosses 45°C or 17%, escalate to the Critical protocol immediately.',
        ],
      },
    ],
  },
]

export const ALL_ALERTS = PILES.flatMap((pile) =>
  pile.alerts.map((alert) => ({ ...alert, pile }))
).sort((a, b) => {
  const order = { critical: 0, warning: 1, faulty: 2, ok: 3 }
  return (order[a.severity] ?? 9) - (order[b.severity] ?? 9)
})
