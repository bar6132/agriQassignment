# Task 1: Backend Architecture Design

**Candidate:** Bar Yael
**Project:** agriQ Storage Monitoring System

## 1. System Architecture & Data Flow

To ensure reliable data ingestion and processing for the Emek Hefer facility, the architecture follows an event-driven microservices pattern. The primary goal is to securely move data from the physical sensor balls to an actionable operator alert with zero data loss.

* **Edge Layer (Physical Site):** The 120 sensor balls (30 per pile across 4 piles) transmit their temperature and moisture readings every 12 hours via a low-power wireless protocol (e.g., LoRaWAN) to the in-cell Gateway.
* **Gateway Layer:** The Gateway bundles the sensor readings with its own ambient temperature and humidity data (collected from inside the cell, outside the pile). It pushes this payload as an encrypted JSON object to the cloud via HTTPS/MQTT.
* **Ingestion & Queueing:** A cloud API Gateway receives the payload and immediately publishes it to a message broker (RabbitMQ). This guarantees data persistence; if backend services are temporarily down, RabbitMQ queues the messages safely until processing resumes.
* **Processing Workers:** A backend worker (e.g., Node.js or Python) consumes messages from the queue to normalize the data, pass it through the **Risk Logic Engine**, and write it to the database.

## 2. Data Sources Integration

The system consolidates the following streams:
1.  **Internal Pile Telemetry:** Temperature and moisture from sensor balls.
2.  **Ambient Cell Telemetry:** Temperature and humidity from the Gateway.
3.  **Environmental Data:** Weather API data for Emek Hefer (fetched via scheduled cron jobs).
4.  **Economic Data:** CBOT commodity prices (fetched daily).
5.  **Bonus Source - Facility Aeration System Logs:** *Justification:* Knowing if the facility's active ventilation fans are currently running is crucial. Active cooling artificially alters ambient cell metrics and can influence surface sensor readings, helping prevent false-positive alerts during routine maintenance.

## 3. Database Structure

A relational database like PostgreSQL is utilized to maintain strict relational integrity between physical assets and their telemetry. A time-series extension (like TimescaleDB) can be applied to the `readings` table for optimized historical querying.

* **`sites`:** `id`, `name`, `location`, `created_at`
* **`piles`:** `id`, `site_id`, `name`, `tonnage`, `status` (OK/Warning/Critical)
* **`sensors`:** `id`, `pile_id`, `hardware_mac`, `layer` (Bottom, Middle, Top), `status` (Active, Faulty)
* **`readings` (Time-Series):** `id`, `sensor_id`, `timestamp`, `temperature`, `moisture`. *(Indexed on timestamp and sensor_id)*
* **`gateway_readings`:** `id`, `site_id`, `timestamp`, `ambient_temp`, `ambient_humidity`
* **`alerts`:** `id`, `pile_id`, `severity`, `triggered_at`, `resolved_at`, `description`

## 4. Risk Logic Engine

The system determines danger by analyzing spatial and temporal patterns, avoiding false alarms triggered by isolated anomalies.

* **Compound Risk Evaluation:** High temperature and high moisture combined pose a significantly higher risk than either metric alone. The engine calculates a weighted "Spoilage Index." For example, 29°C at 13% moisture is "OK". However, 29°C at 16.5% moisture triggers a "Warning" because the elevated moisture accelerates mold risk even below the 30°C threshold.
* **Spatial Clustering (The "Hotspot" Rule):** A single sensor reading 48°C while surrounding sensors read 22°C is likely a hardware fault. The system flags it as "Erratic." Conversely, if sensors S01, S02, and S03 (all in the bottom layer) show a synchronized upward trend, the engine confirms a localized biological event (hotspot) and escalates the pile's risk status.
* **Temporal Trend Analysis:**
    * *Gradual Worsening:* The engine tracks the rate of change over a rolling 7-day window. A slow, steady rise triggers a "Warning" to operators to continue observing or activate aeration.
    * *Sudden Change:* A rapid spike (e.g., >4°C between consecutive 12-hour readings) overrides the gradual rules and triggers an immediate "Critical" alert, signifying acute combustion risk.

## 5. Trade-offs & Future Integrations

* **Database Trade-off:** While a NoSQL database (like MongoDB) easily handles flexible IoT payloads, PostgreSQL was chosen to enforce strict ACID compliance. The physical reality of the cell (30 sensors per pile) is rigid, and a relational schema prevents orphan telemetry data.
* **ERP & Commodity Integration:** Future architecture will include an event-driven hook into the client's ERP. If CBOT wheat prices hit a monthly high at the exact same time the Risk Logic Engine detects a steady 14-day degradation in the Emek East pile, the system can autonomously advise the ERP to prioritize selling that specific pile immediately, maximizing yield value before spoilage occurs.