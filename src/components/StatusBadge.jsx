const CONFIG = {
  ok:       { label: 'OK',       bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500'  },
  warning:  { label: 'WARNING',  bg: 'bg-amber-100',  text: 'text-amber-800',  dot: 'bg-amber-500'  },
  critical: { label: 'CRITICAL', bg: 'bg-red-100',   text: 'text-red-800',   dot: 'bg-red-500'    },
  faulty:   { label: 'FAULT',    bg: 'bg-gray-100',  text: 'text-gray-600',  dot: 'bg-gray-400'   },
}

/**
 * @param {{ status: 'ok'|'warning'|'critical'|'faulty', size?: 'sm'|'md'|'lg' }} props
 */
export default function StatusBadge({ status, size = 'md' }) {
  const cfg = CONFIG[status] ?? CONFIG.ok
  const textSize =
    size === 'lg' ? 'text-sm font-bold' : size === 'sm' ? 'text-xs font-semibold' : 'text-xs font-semibold'
  const px =
    size === 'lg' ? 'px-3 py-1.5' : 'px-2.5 py-1'
  const dotSize =
    size === 'lg' ? 'w-2.5 h-2.5' : 'w-2 h-2'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${px} ${cfg.bg} ${cfg.text} ${textSize} tracking-wide whitespace-nowrap`}
    >
      <span className={`${dotSize} rounded-full ${cfg.dot} ${status === 'critical' ? 'animate-pulse' : ''}`} />
      {cfg.label}
    </span>
  )
}
