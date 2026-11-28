import { getJobBalance } from "../utils/payment";

const statusThemes = {
  bench: "bg-sky-50 text-sky-700 border-sky-200",
  quoted: "bg-amber-50 text-amber-700 border-amber-200",
  repair: "bg-violet-50 text-violet-700 border-violet-200",
  ready: "bg-emerald-50 text-emerald-700 border-emerald-200",
  shelf: "bg-slate-100 text-slate-500 border-slate-200",
  done: "bg-slate-200 text-slate-500 border-slate-300",
};

export default function JobCard({ job, onClick }) {
  const balance = getJobBalance(job);
  function setStatus() {
    if (balance > 0) {
      return `-₦${balance.toLocaleString()}`;
    }
    if (job.quotedCost === 0) {
      return "UnQuoted";
    }
    return "✓ Paid";
  }

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-[#CBD5E1] rounded-2xl px-4 py-3.5 shadow-xs hover:shadow-sm active:scale-[0.985] transition-all flex items-center gap-3"
    >
      {/* Tape tag */}
      <span className="shrink-0 px-2.5 py-1.5 bg-[#0F172A] text-white text-xs font-black rounded-xl tabular-nums tracking-wide">
        #{job.tapeTag}
      </span>

      {/* Device + customer */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-[#0F172A] m-0 truncate leading-snug">
          {job.deviceModel}
        </p>
        <p className="text-xs text-[#64748B] m-0 truncate font-medium mt-0.5">
          {job.customerName}
        </p>
        {job.dateIn && (
          <p className="text-[11px] text-slate-400 m-0 mt-0.5 tabular-nums">
            {new Date(job.dateIn + "T00:00:00").toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        )}
      </div>

      {/* Right side: status + balance */}
      <div className="shrink-0 flex flex-col items-end gap-1.5">
        <span
          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xl border ${
            statusThemes[job.status] ??
            "bg-slate-100 text-slate-500 border-slate-200"
          }`}
        >
          {job.status}
        </span>
        <span
          className={`text-xs font-bold tabular-nums ${
            balance > 0 ? "text-rose-600" : "text-emerald-600"
          }`}
        >
          {setStatus()}
        </span>
      </div>

      {/* Chevron */}
      <svg
        className="w-4 h-4 shrink-0 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 4.5l7.5 7.5-7.5 7.5"
        />
      </svg>
    </button>
  );
}
