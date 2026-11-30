# Repair Shop Tracker (v0.2)

A workshop management web app built by a laptop technician to replace paper notebooks with a fast digital intake pipeline. Designed for repair desks and hardware shops — physical **Tape ID** matching, live status tracking, and Naira (₦) financial accounting.

---

## Features

### Job Management
- **Quick Drop Intake** — Counter modal capturing customer name, WhatsApp contact, device model, reported fault, deposit, and Tape Tag
- **Job Detail Sheet** — Full bottom-sheet view per job with in-place editing (name, phone, device, fault, quoted cost) without leaving the dashboard
- **Status Pipeline** — Six stages with one-tap progression:
  - `bench` — On the diagnostic bench
  - `quoted` — Awaiting customer approval
  - `repair` — Actively under repair
  - `ready` — Repaired, awaiting pickup
  - `done` — Collected and settled
  - `shelf` — Cold storage / awaiting parts
- **Repair Task Checklist** — Per-job step list with done/undone toggle, progress bar, and completion counter. Persisted independently per job in `localStorage`

### Search & Filtering
- **Live Search** — Apple-style search bar with auto-focus on open, Escape to clear, and real-time filtering across all job fields (name, device, fault, phone, tape tag)
- **Status Filter Pills** — One-tap queue filtering (`All`, `Bench`, `Quoted`, `Repair`, `Ready`, `Done`, `Shelf`) with live count badges per status

### Finances
- **Payment Log** — Tracks each payment as a `[amount, date]` entry; full log visible per job with running total and outstanding balance
- **Inline Payment Collection** — Collect partial or full payments directly from the Job Detail sheet
- **Dashboard Metrics** — Live strip showing active jobs, devices ready for pickup, and total uncollected cash (₦)

### Communication
- **WhatsApp Messaging** — Context-aware pre-filled messages:
  - `quoted` → sends diagnosis + cost breakdown + deposit request
  - `ready` → sends pickup notification with outstanding balance
  - Nigerian phone numbers normalized automatically (`0XX`, `+234`, `00234` → `234XXXXXXXXXX`)

### Data & Persistence
- **`localStorage` Persistence** — All jobs, settings, and per-job task lists survive page refreshes with no backend
- **JSON Backup / Restore** — Export a versioned `.json` snapshot (`jobs + settings + tasksByJobId`) and restore it in one step
- **Intake Date** — `dateIn` stamped on every job and shown on the job card

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React 19](https://react.dev/) |
| Build Tool | [Vite](https://vite.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) + custom light-mode design tokens |
| Linting | ESLint 9 |

---

## Getting Started

**Prerequisites:** Node.js v18+ and npm.

```bash
# Clone
git clone https://github.com/izik-adio/repair-shop-tracker.git
cd repair-shop-tracker

# Install
npm install

# Dev server
npm run dev

# Production build
npm run build
```

---

## Roadmap

- [x] **v0.1** — Core state engine: intake, tape tagging, status pipeline, balance calculation, KPI strip
- [x] **v0.2** — Persistence, communication & editing:
  - `localStorage` persistence for jobs, settings, and per-job task lists
  - WhatsApp messaging (quote + pickup notifications)
  - In-place job editing from the detail sheet
  - Live search across all job fields
  - Payment log with per-entry date tracking
  - JSON backup and restore
  - Per-job repair task checklist with progress tracking
  - Intake date stamping
- [ ] **v0.3** — Mobile & ecosystem expansion:
  - Full TypeScript migration
  - Native cross-platform via React Native + Expo (camera-based Tape ID scanning, push notifications)

---

## License

[MIT](LICENSE)
