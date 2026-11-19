# Repair Shop Tracker (v0.1)

A fast, lightweight workshop management web app built by a laptop technician to replace manual paper notebooks and unorganized counter intake with a streamlined digital pipeline.

Designed specifically for repair desks and hardware workshops, Repair Shop Tracker eliminates lost devices, missing tickets, and untracked balances through physical **Tape ID** matching, live status tracking, and automated Naira (₦) financial accounting.

---

## ⚡ Overview

In a bustling electronics repair shop, paper job cards get smudged, misplaced, or decoupled from customer gear. Repair Shop Tracker bridges physical workshop workflow with digital speed:
- **Tape ID Tracking:** Auto-increments physical masking-tape ID numbers affixed directly onto customer laptops, chargers, and parts.
- **Visual Status Pipelines:** Moves jobs seamlessly across operational stages:
  - `bench` &mdash; Under diagnostic review on the bench
  - `quoted` &mdash; Diagnostic complete; awaiting customer price approval
  - `repair` &mdash; Approved and actively undergoing component/board repair
  - `ready` &mdash; Repaired, tested, and waiting for customer pickup
  - `done` &mdash; Collected and completely settled
  - `shelf` &mdash; Cold storage or awaiting parts
- **Financial Balance Engine:** Automatically calculates total cost, deposit, and outstanding balance in Naira (₦) per job and across the workshop.

---

## 🚀 Current Features (v0.1)

- **Real-Time Metric Strip:** High-visibility heads-up display tracking:
  - **Active Jobs** currently in the repair pipeline
  - **Ready for Pickup** devices awaiting collection
  - **Uncollected Cash (₦)** outstanding balance across all uncollected jobs
- **Status Filter Pills:** One-tap filtering (`All`, `Bench`, `Quoted`, `Repair`, `Ready`, `Done`, `Shelf`) with dynamic count badges to quickly inspect specific queue states.
- **Quick Drop Intake Form:** Fast counter intake modal/drawer capturing customer name, WhatsApp contact, device model, reported fault, initial deposit, and assigned Tape Tag.
- **Inline Partial Payment Collection:** On-the-fly payment logger updating job balance without needing to leave the dashboard.
- **Daylight-Friendly Mobile-First UI:** Tailored with crisp contrast, clean borders, and light-mode design tokens optimized for phone screens under bright workshop lighting.

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Styling:** CSS3 & [Tailwind CSS v4](https://tailwindcss.com/) with custom Light Mode design tokens
- **Linting & Code Quality:** ESLint 9

---

## 🗺️ Product Roadmap

- [x] **v0.1 — Core State Engine (Current):**
  - Interactive job intake, dynamic tape tagging, status progression, balance calculation, and workshop KPI strip.
- [ ] **v0.2 — Persistence & Communication:**
  - `localStorage` and IndexedDB offline persistence for network resilience.
  - One-click WhatsApp notification links (`wa.me`) with pre-filled status and balance alerts.
- [ ] **v0.3 — Mobile & Ecosystem Expansion:**
  - Full TypeScript migration.
  - Native cross-platform build via React Native & Expo for camera-based barcode/Tape ID scanning and push notifications.

---

## 🏁 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` (comes with Node.js)

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/izik-adio/repair-shop-tracker.git
   cd repair-shop-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
