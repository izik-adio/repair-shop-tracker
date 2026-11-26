import { useState } from "react";
import MetricStrip from "./components/MetricStrip";
import JobList from "./components/JobList";
import QuickDropForm from "./components/QuickDropForm";
import "./App.css";
import { useLocalStorageState } from "./hooks/useLocalStorageState";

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

  function handleAddJob(newJob) {
    setJobs((prevJobs) => [...prevJobs, newJob]);
    setSettings((settings) => ({
      ...settings,
      lastTapeIndex: newJob.tapeTag,
    }));
  }

  function handleUpdateJob(id, status = "", pay = 0) {
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === id
          ? {
              ...job,
              status: status || job.status,
              amountPaid: job.amountPaid + pay,
            }
          : job,
      ),
    );
  }

  const nextTapeTag =
    jobs.reduce((max, job) => Math.max(max, Number(job.tapeTag) || 0), 0) + 1;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased">
      <div className="w-full max-w-[480px] mx-auto min-h-screen px-4 pt-4 pb-28 flex flex-col gap-4">
        <Header jobs={jobs} />
        <MetricStrip jobs={jobs} />
        <JobList
          jobs={jobs}
          onUpdateJob={handleUpdateJob}
          settings={settings}
        />
        <QuickDropForm onAddJob={handleAddJob} nextTapeTag={nextTapeTag} />
      </div>
    </div>
  );
}

/* Top App Header */
function Header({ jobs }) {
  return (
    <header className="flex items-center justify-between pb-2 border-b border-slate-200/80">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7] ring-4 ring-sky-100"></span>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-[#0F172A] leading-tight m-0">
            Repair Tracker
          </h1>
          <p className="text-[11px] font-semibold text-[#475569] tracking-wide uppercase m-0">
            Workshop Desk
          </p>
        </div>
      </div>
      <span className="text-xs font-semibold px-2.5 py-1 bg-white border border-[#CBD5E1] text-[#0F172A] rounded-full tabular-nums shadow-2xs">
        {jobs.length} Jobs
      </span>
    </header>
  );
}
