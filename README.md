# agriQ — Grain Storage Operator Dashboard

A real-time grain storage monitoring dashboard built for the **agriQ** take-home assignment. Designed for non-technical grain storage operators who need to identify and act on problems immediately.

---

## Task 1 — Backend Architecture Design

See [`Task1_Architecture_Design.md`](./Task1_Architecture_Design.md) for the full system design document, including:
- Data ingestion pipeline (LoRaWAN → MQTT → RabbitMQ → PostgreSQL/TimescaleDB)
- Database schema (sites, piles, sensors, readings, alerts)
- Risk logic engine (compound risk, spatial hotspot detection, fault isolation)
- ERP & CBOT integration strategy

See [`Task1_Why.md`](./Task1_Why.md) for the reasoning behind key architectural decisions.

---

## Task 2 — Operator Dashboard

### Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 6 | Build tool & dev server |
| React Router DOM | 7 | Client-side routing |
| Tailwind CSS | 3 | Utility-first styling |
| Lucide React | latest | Iconography |

### Pages

**`/` — Sites Overview**
- Summary card per pile showing status, average temperature, and average moisture
- Click any card to expand a full **Sensor Map** with all 30 sensor balls across 3 layers (Bottom S01–S10, Middle S11–S20, Top S21–S30)
- Hotspot sensors (from `pile.alerts`) pulse in dark amber to distinguish a localised problem from a baseline-warm pile

**`/alerts` — Active Alerts**
- Prioritised list (Critical → Warning → Fault)
- Each card shows: affected pile, sensors involved, live readings, and plain-English action steps
- Header tally: `N active alerts · X Critical · Y Warning · Z Fault`

### Status Logic

| Metric | OK | Warning | Critical |
|---|---|---|---|
| Temperature | < 30°C | 30 – 45°C | > 45°C |
| Moisture | < 14% | 14 – 17% | > 17% |

Pile status is the **worst** of any sensor's compound (temp + moisture) status.

### Mock Data

| Pile | Status | Avg Readings | Problem Sensors |
|---|---|---|---|
| Emek North | ✅ OK | 21°C / 12.5% | None |
| Emek South | ⚠️ Warning | 28°C / 13.2% | S01–S04: 44°C / 16.1% |
| Emek East | 🔴 Critical | 26°C / 13.0% | S11–S15: 51°C / 18.4% · S28: Faulty |
| Emek West | ⚠️ Warning | 35°C / 14.8% | S06–S08: 39°C / 16.2% |

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# 1. Clone the repository
git clone <repo-url>
cd agriQassignment

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## Project Structure

```
src/
├── data/
│   └── MockData.js        # All pile data, sensor generation, threshold logic
├── components/
│   ├── NavBar.jsx          # Sticky navigation with live alert count badge
│   ├── PileCard.jsx        # Summary card (status, avg readings, problem count)
│   ├── PileDetail.jsx      # Expanded sensor map with hotspot detection
│   ├── SensorLayer.jsx     # Top / Middle / Bottom layer grid
│   ├── SensorDot.jsx       # Individual sensor dot with hover tooltip
│   └── StatusBadge.jsx     # OK / Warning / Critical / Fault badge
└── pages/
    ├── SitesPage.jsx       # Page 1 — Sites overview
    └── AlertsPage.jsx      # Page 2 — Active alerts
```
