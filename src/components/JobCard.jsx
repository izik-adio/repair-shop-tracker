import CollectPayment from "./CollectPayment";
import { handleClick } from "../whatsapp";
import { getJobBalance } from "../utils/payment";
const statusThemes = {
  bench: "bg-[#E0F2FE] text-[#0369A1] border-sky-300",
  quoted: "bg-[#FEF3C7] text-[#B45309] border-amber-300",
  repair: "bg-[#EDE9FE] text-[#6D28D9] border-purple-300",
  ready: "bg-[#DCFCE7] text-[#15803D] border-emerald-300",
  shelf: "bg-[#F1F5F9] text-[#475569] border-slate-300",
  done: "bg-[#E2E8F0] text-[#334155] border-slate-400",
};

export default function JobCard({
  job,
  onUpdateJob,
  statusList,
  settings,
  handleClick,
  children,
}) {
  const balance = getJobBalance(job);

  return (
    <div
      className="bg-white border border-[#CBD5E1] rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-sm transition-shadow flex flex-col gap-3"
      onClick={handleClick}
    >
      <div className="space-y-3">
        {/* Header: Tape Tag + Device Model */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <p className="px-2.5 py-1 bg-[#0F172A] text-white text-xs font-black rounded-lg tabular-nums tracking-wide shadow-xs shrink-0 m-0">
              # {job.tapeTag}
            </p>
            <p className="font-bold text-[#0F172A] text-base leading-snug m-0 truncate">
              <span className="text-[10px] font-semibold text-[#475569] uppercase tracking-wider block">
                Device:
              </span>
              {job.deviceModel}
            </p>
          </div>
        </div>

        {/* Customer & Phone details */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-[#F8FAFC] p-2.5 rounded-xl border border-slate-100">
            <p className="font-semibold text-[#475569] uppercase tracking-wide text-[10px] m-0 mb-0.5">
              Customer:
            </p>
            <p className="font-bold text-[#0F172A] text-sm m-0 truncate">
              {job.customerName}
            </p>
          </div>
          <div className="bg-[#F8FAFC] p-2.5 rounded-xl border border-slate-100">
            <p className="font-semibold text-[#475569] uppercase tracking-wide text-[10px] m-0 mb-0.5">
              Phone No:
            </p>
            <p className="font-semibold text-[#0F172A] text-sm tabular-nums m-0 truncate">
              {job.phone}
            </p>
          </div>
        </div>

        {/* Status Dropdown */}
        <label
          className="flex items-center justify-between gap-2 text-xs font-semibold text-[#475569] uppercase tracking-wide"
          onClick={(e) => e.stopPropagation()}
        >
          <span>Status:</span>
          <select
            value={job.status}
            onChange={(e) => onUpdateJob(job.id, e.target.value)}
            className={`min-h-[48px] px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer border shadow-xs transition-transform active:scale-[0.97] outline-none ${
              statusThemes[job.status] ||
              "bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]"
            }`}
          >
            {statusList.map((s) => (
              <option key={s} value={s} style={{ textTransform: "capitalize" }}>
                {s}
              </option>
            ))}
          </select>
        </label>

        {/* Fault description */}
        <div className="bg-amber-50/60 border border-amber-200/70 rounded-xl p-2.5 text-xs">
          <p className="font-bold text-[#B45309] uppercase tracking-wide text-[10px] m-0 mb-0.5">
            Fault:
          </p>
          <p className="text-[#0F172A] font-medium leading-relaxed m-0">
            {job.fault}
          </p>
        </div>

        {/* Balance */}
        <p className="flex items-center justify-between text-xs font-semibold text-[#475569] uppercase tracking-wide pt-2 border-t border-slate-100 m-0">
          <span>Balance:</span>
          <span
            className={`text-sm font-bold px-3 py-1 rounded-xl border tabular-nums ${
              balance > 0
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200"
            }`}
          >
            -₦{balance}
          </span>
        </p>
      </div>

      {balance > 0 && (
        <div onClick={(e) => e.stopPropagation()}>
          <CollectPayment
            onUpdateJob={onUpdateJob}
            job={job}
            balance={balance}
          />
        </div>
      )}

      {/* send message */}
      <div onClick={(e) => e.stopPropagation()}>
        {job.status == "ready" ? (
          <SendMessage
            btnMsg={"Ready for Pickup"}
            job={job}
            settings={settings}
          />
        ) : (
          <SendMessage btnMsg={"Send Quote"} job={job} settings={settings} />
        )}
      </div>

      {/* delete job */}
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
}

function SendMessage({ btnMsg, job, settings }) {
  return (
    <button
      onClick={() => {
        const response = handleClick(job, settings.shopName);
        // response[0] is either true or flase based on the phonenumber validity
        response[0] ? window.open(response[1]) : alert(response[1]);
      }}
    >
      {btnMsg}
    </button>
  );
}
