# Task 1: Architecture Decisions - "The Why"

**Candidate:** Bar Yael
**Project:** agriQ Storage Monitoring System

This document provides the technical and product reasoning behind the architectural choices made in the Task 1 Backend Design.

## 1. System Architecture & Data Flow (The "Why")
* **The Problem:** We have 120 wireless sensor balls sitting in massive piles of grain sending data. If the backend server crashes, goes down for maintenance, or experiences a network drop, we cannot afford to lose that historical data.
* **The Solution (Message Queue):** We placed a message broker (RabbitMQ) between the Gateway and the Processing Workers. This decouples data ingestion from data processing. If the Node.js or Python backend worker is offline, the queue holds the messages safely until the system is back online. This guarantees zero data loss and demonstrates a resilient, production-grade architecture rather than a fragile direct-to-database script.

## 2. Data Sources Integration (The "Why")
* **The Problem:** The assignment requires consolidating internal, ambient, weather, and commodity data, and asks for "Any other source you believe is relevant."
* **The Solution (Aeration Logs):** We added "Facility Aeration System Logs." In the real world, grain silos have massive fans to cool the grain. If a fan turns on, the ambient temperature drops temporarily. If the system does not know the fan is running, it might falsely conclude the grain is perfectly safe when it is actually just being artificially cooled. Including this shows a strong understanding of the physical reality of the facility, not just the software.

## 3. Database Structure (The "Why")
* **The Problem:** The system must store high-volume telemetry readings alongside static, structured data (like the physical location of the piles and sensors).
* **The Solution (PostgreSQL + Time-Series):** We deliberately chose a relational database (PostgreSQL) over a NoSQL database (like MongoDB). The physical layout of the warehouse is rigid and relational (a cell has exactly 4 piles, a pile has exactly 30 sensors). PostgreSQL enforces strict rules (ACID compliance) so we do not end up with "orphan" sensor data belonging to a pile that doesn't exist. We also included a time-series extension (like TimescaleDB) because standard relational databases get bogged down when querying thousands of chronological sensor readings.

## 4. Risk Logic Engine (The "Why")
* **The Problem:** The assignment specifically asks how to distinguish between a malfunctioning sensor and a real problem developing inside the grain.
* **The Solution (Spatial & Temporal Logic):**
    * **Hardware Faults:** Physics dictates that heat spreads; it does not isolate to a 5-inch radius. If one sensor spikes to 48°C but the adjacent sensors read 22°C, it is flagged as a broken sensor, preventing false alarms.
    * **Compound Risk:** High temperature combined with high moisture is a deadly combination. We designed a "Spoilage Index" to mathematically combine them, ensuring that even moderate temperatures trigger warnings if moisture is high enough to breed mold.
    * **Hotspots:** By looking for spatial clusters (e.g., three adjacent bottom sensors rising together), the engine confirms a real, localized biological fire hazard.

## 5. Trade-offs & Future Integrations (The "Why")
* **The Problem:** The prompt asks to show where future integrations with ERP systems and commodity markets fit into the big picture.
* **The Solution (Business Logic):** Instead of just stating "we will build an API," we provided a real-world business use case: If the wheat price on the CBOT is at a monthly high, and the system detects a steady 14-day degradation in a specific pile, the system can autonomously push an alert to the client's ERP advising them to sell that exact pile immediately. This maximizes yield value before spoilage occurs, demonstrating product-minded engineering that drives actual business value.