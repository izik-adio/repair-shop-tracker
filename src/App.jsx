import { useRef } from "react";
import MetricStrip from "./components/MetricStrip";
import JobList from "./components/JobList";
import QuickDropForm from "./components/QuickDropForm";
import "./App.css";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
import {
  downloadBackupJson,
  parseAndValidateBackup,
  applyBackupTasksToStorage,
} from "./utils/backup";

const initialJobs = [];
const initialSettings = {
  shopName: "Neo Tech",
  lastTapeIndex: 0,
  lastBackupDate: null,
};

export default function App() {
  const [jobs, setJobs] = useLocalStorageState(initialJobs, "jobs");
  const [settings, setSettings] = useLocalStorageState(
    initialSettings,
    "settings",
  );
  const restoreInputRef = useRef(null);

  function handleAddJob(newJob) {
    setJobs((prevJobs) => [...prevJobs, newJob]);
    setSettings((s) => ({ ...s, lastTapeIndex: newJob.tapeTag }));
  }

  function handleBackup() {
    downloadBackupJson(jobs, settings);
    setSettings((s) => ({
      ...s,
      lastBackupDate: new Date().toISOString().split("T")[0],
    }));
  }

  function handleRestoreFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const restored = parseAndValidateBackup(evt.target.result);
        const confirmed = window.confirm(
          `Restore ${restored.jobs.length} jobs from backup?\nThis will replace all current data.`,
        );
        if (!confirmed) return;
        applyBackupTasksToStorage(jobs, restored);
        setJobs(restored.jobs);
        setSettings(restored.settings);
      } catch (err) {
        alert(`Restore failed: ${err.message}`);
      }
    };
    reader.readAsText(file);
    // reset input so the same file can be re-selected
    e.target.value = "";
  }

  const nextTapeTag =
    jobs.reduce((max, job) => Math.max(max, Number(job.tapeTag) || 0), 0) + 1;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased">
      <div className="w-full max-w-[480px] mx-auto min-h-screen px-4 pt-4 pb-28 flex flex-col gap-4">
        <Header
          jobs={jobs}
          lastBackupDate={settings.lastBackupDate}
          onBackup={handleBackup}
          onRestoreClick={() => restoreInputRef.current?.click()}
        />
        {/* Hidden file input for restore */}
        <input
          ref={restoreInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={handleRestoreFile}
        />

        <MetricStrip jobs={jobs} />
        <JobList jobs={jobs} setJobs={setJobs} settings={settings} />
        <QuickDropForm onAddJob={handleAddJob} nextTapeTag={nextTapeTag} />
      </div>
    </div>
  );
}

/* ── Header ────────────────────────────────────────────────── */
function Header({ jobs, lastBackupDate, onBackup, onRestoreClick }) {
  return (
    <header className="flex items-center justify-between pb-2 border-b border-slate-200/80">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7] ring-4 ring-sky-100 shrink-0" />
        <div>
          <h1 className="text-lg font-bold tracking-tight text-[#0F172A] leading-tight m-0">
            Repair Tracker
          </h1>
          <p className="text-[11px] font-semibold text-[#475569] tracking-wide uppercase m-0">
            Workshop Desk
          </p>
        </div>
      </div>

      {/* Right: job count + backup/restore */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold px-2.5 py-1 bg-white border border-[#CBD5E1] text-[#0F172A] rounded-full tabular-nums shadow-2xs">
          {jobs.length} Jobs
        </span>

        {/* Backup button */}
        <button
          onClick={onBackup}
          title={
            lastBackupDate ? `Last backup: ${lastBackupDate}` : "No backup yet"
          }
          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl bg-white border border-[#CBD5E1] text-[#475569] hover:bg-slate-50 active:scale-90 transition-all shadow-2xs relative"
          aria-label="Download backup"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          {/* Red dot if no recent backup */}
          {!lastBackupDate && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-500" />
          )}
        </button>

        {/* Restore button */}
        <button
          onClick={onRestoreClick}
          title="Restore from backup file"
          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl bg-white border border-[#CBD5E1] text-[#475569] hover:bg-slate-50 active:scale-90 transition-all shadow-2xs"
          aria-label="Restore backup"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 7.5m0 0L7.5 12m4.5-4.5V21"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
