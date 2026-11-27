import { getJobBalance } from "../utils/payment";

export default function MetricStrip({ jobs }) {
  const activeCount = jobs.filter(
    (job) => !["done", "shelf"].includes(job.status)
  ).length;

  const readyCount = jobs.filter((job) => job.status === "ready").length;

  const uncollectedCash = jobs
    .filter((job) => job.status !== "shelf")
    .reduce((acc, job) => acc + getJobBalance(job), 0);

  return (
    <div className="grid grid-cols-3 gap-2.5 p-3 bg-white border border-[#CBD5E1] rounded-2xl shadow-xs">
      <p className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#F8FAFC] border border-slate-100 text-center text-[11px] font-semibold text-[#475569] uppercase tracking-wider m-0">
        Active Jobs:
        <span className="text-xl font-bold text-[#0F172A] tabular-nums mt-1">
          {activeCount}
        </span>
      </p>

      <p className="flex flex-col items-center justify-center p-2 rounded-xl bg-emerald-50/70 border border-emerald-100 text-center text-[11px] font-semibold text-[#15803D] uppercase tracking-wider m-0">
        Ready Jobs:
        <span className="text-xl font-bold text-[#15803D] tabular-nums mt-1">
          {readyCount}
        </span>
      </p>

      <p className="flex flex-col items-center justify-center p-2 rounded-xl bg-amber-50/70 border border-amber-100 text-center text-[11px] font-semibold text-[#B45309] uppercase tracking-wider m-0">
        uncollected Cash:
        <span className="text-base sm:text-lg font-bold text-[#B45309] tabular-nums mt-1 truncate max-w-full">
          ₦{uncollectedCash.toLocaleString()}
        </span>
      </p>
    </div>
  );
}
