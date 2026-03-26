import { useState } from 'react'
import { LayoutGrid, AlertTriangle, CheckCircle } from 'lucide-react'
import { PILES, STATUS } from '../data/MockData.js'
import PileCard from '../components/PileCard.jsx'
import PileDetail from '../components/PileDetail.jsx'

export default function SitesPage() {
  const [selectedId, setSelectedId] = useState(null)

  const selectedPile = PILES.find((p) => p.id === selectedId) ?? null

  const handleCardClick = (id) => {
    setSelectedId((prev) => (prev === id ? null : id))
  }

  const criticalPiles = PILES.filter((p) => p.status === STATUS.CRITICAL)
  const warningPiles  = PILES.filter((p) => p.status === STATUS.WARNING)
  const okPiles       = PILES.filter((p) => p.status === STATUS.OK)

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">

        {criticalPiles.length > 0 && (
          <div className="mb-5 flex items-center gap-3 bg-red-600 text-white px-5 py-3 rounded-xl shadow-lg animate-pulse">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p className="font-bold">
              CRITICAL ALERT:{' '}
              {criticalPiles.map((p) => p.name).join(', ')}{' '}
              {criticalPiles.length === 1 ? 'requires' : 'require'} immediate action.
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <LayoutGrid className="w-7 h-7" />
              Sites Overview
            </h1>
            <p className="text-gray-500 mt-1 text-sm">Emek facility · 4 grain storage piles</p>
          </div>

          <div className="flex flex-wrap gap-2 text-sm">
            {criticalPiles.length > 0 && (
              <span className="flex items-center gap-1.5 bg-red-100 text-red-700 font-semibold px-3 py-1.5 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                {criticalPiles.length} Critical
              </span>
            )}
            {warningPiles.length > 0 && (
              <span className="flex items-center gap-1.5 bg-amber-100 text-amber-700 font-semibold px-3 py-1.5 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                {warningPiles.length} Warning
              </span>
            )}
            {okPiles.length > 0 && (
              <span className="flex items-center gap-1.5 bg-green-100 text-green-700 font-semibold px-3 py-1.5 rounded-lg">
                <CheckCircle className="w-3.5 h-3.5" />
                {okPiles.length} OK
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {PILES.map((pile) => (
            <PileCard
              key={pile.id}
              pile={pile}
              selected={selectedId === pile.id}
              onClick={() => handleCardClick(pile.id)}
            />
          ))}
        </div>

        {selectedPile && <PileDetail pile={selectedPile} />}

        {!selectedId && (
          <p className="text-center text-gray-400 text-sm mt-6">
            Click any pile card above to inspect its sensor map
          </p>
        )}
      </div>
    </div>
  )
}
