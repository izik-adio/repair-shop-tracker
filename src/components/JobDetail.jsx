import { useState } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { getTotalPaid, getJobBalance } from "../utils/payment";
import { handleClick } from "../whatsapp";
import CollectPayment from "./CollectPayment";

/* ─── Status theme map ─────────────────────────────────────────────────────── */
const statusThemes = {
  bench: { pill: "bg-sky-100 text-sky-700 border-sky-200", dot: "bg-sky-500" },
  quoted: {
    pill: "bg-amber-100 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  repair: {
    pill: "bg-violet-100 text-violet-700 border-violet-200",
    dot: "bg-violet-500",
  },
  ready: {
    pill: "bg-emerald-100 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
  shelf: {
    pill: "bg-slate-100 text-slate-500 border-slate-200",
    dot: "bg-slate-400",
  },
  done: {
    pill: "bg-slate-200 text-slate-600 border-slate-300",
    dot: "bg-slate-500",
  },
};
const statusList = ["bench", "quoted", "repair", "ready", "done", "shelf"];

/* ─── JobDetail ────────────────────────────────────────────────────────────── */
export default function JobDetail({
  job,
  onClose,
  onUpdateJob,
  onDelete,
  settings,
}) {
  const [tasks, setTasks] = useLocalStorageState([], job.id);
  const [taskText, setTaskText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(job);

  const totalPaid = getTotalPaid(job.amountPaid);
  const balance = getJobBalance(job);
  const theme = statusThemes[job.status] ?? statusThemes.bench;

  /* ── tasks ── */
  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onUpdateJob(job.id, {
      customerName: formData.customerName.trim(),
      phone: formData.phone.trim(),
      deviceModel: formData.deviceModel.trim(),
      fault: formData.fault.trim(),
      quotedCost: Number(formData.quotedCost) || 0,
    });
    setIsEditing(false);
  }

  function handleAddTask(e) {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : `task-${Date.now()}`,
      text: trimmed,
      done: false,
    };
    setTasks((prev) => [...prev, newTask]);
    setTaskText("");
  }

  function handleToggleTask(taskId) {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
    );
  }

  function handleDeleteTask(taskId) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }

  /* ── whatsapp ── */
  function handleWhatsApp() {
    const [ok, payload] = handleClick(job, settings?.shopName ?? "");
    ok ? window.open(payload) : alert(payload);
  }

  /* ── delete ── */
  function handleDelete() {
    const confirmed = window.confirm(
      `Delete job for ${job.deviceModel}?\nThis cannot be undone.`,
    );
    if (confirmed) onDelete(job);
  }

  const doneTasks = tasks.filter((t) => t.done).length;
  const totalTasks = tasks.length;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end bg-slate-900/50 backdrop-blur-xs"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Sheet */}
      <div className="bg-[#F8FAFC] w-full max-w-[480px] mx-auto rounded-t-3xl shadow-2xl flex flex-col max-h-[94dvh]">
        {/* ── Drag handle ── */}
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1 rounded-full bg-slate-300" />
        </div>

        {/* ── Scrollable body ── */}
        <div className="overflow-y-auto flex flex-col gap-0 px-4 pb-10">
          {/* ══ HEADER ══════════════════════════════════════════════════ */}
          <div className="flex items-center justify-between py-3 mb-1">
            <button
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-500 active:scale-95 transition-all shadow-xs"
              aria-label="Back"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            <div className="flex-1 px-3 min-w-0">
              <p className="text-[11px] font-bold text-[#475569] uppercase tracking-widest m-0">
                Job #{job.tapeTag}
              </p>
              {isEditing ? (
                <input
                  type="text"
                  name="deviceModel"
                  value={formData.deviceModel}
                  onChange={handleChange}
                  placeholder="Device model"
                  className="w-full mt-0.5 px-2.5 py-1.5 bg-white border border-[#CBD5E1] rounded-xl text-sm font-bold text-[#0F172A] outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] transition-all"
                />
              ) : (
                <h2 className="text-base font-extrabold text-[#0F172A] m-0 truncate leading-tight">
                  {job.deviceModel}
                </h2>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                if (isEditing) {
                  setFormData(job);
                  setIsEditing(false);
                } else {
                  setFormData(job);
                  setIsEditing(true);
                }
              }}
              className={`mr-2 min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border active:scale-95 transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                isEditing
                  ? "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs"
              }`}
            >
              {isEditing ? (
                "Cancel"
              ) : (
                <>
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z"
                    />
                  </svg>
                  Edit
                </>
              )}
            </button>

            {/* Status pill select */}
            <select
              value={job.status}
              onChange={(e) => onUpdateJob(job.id, { status: e.target.value })}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer outline-none active:scale-95 transition-all ${theme.pill}`}
            >
              {statusList.map((s) => (
                <option
                  key={s}
                  value={s}
                  style={{ textTransform: "capitalize" }}
                >
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* ══ CUSTOMER INFO ════════════════════════════════════════════ */}
          <Section label="Customer">
            <div className="grid grid-cols-2 gap-2.5">
              <InfoTile
                label="Name"
                value={isEditing ? formData.customerName : job.customerName}
                isEditing={isEditing}
                handleChange={handleChange}
              />

              {isEditing ? (
                <InfoTile
                  label="Phone (tap to call)"
                  value={formData.phone}
                  accent
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
              ) : (
                <a
                  href={`tel:${job.phone}`}
                  className="no-underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <InfoTile
                    label="Phone (tap to call)"
                    value={job.phone}
                    accent
                    isEditing={isEditing}
                    handleChange={handleChange}
                  />
                </a>
              )}
            </div>

            {/* WhatsApp button */}
            {!isEditing && (
              <button
                onClick={handleWhatsApp}
                className="mt-2.5 w-full min-h-[48px] flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-sm active:scale-[0.98] transition-all"
              >
                <WhatsAppIcon />
                {job.status === "ready"
                  ? "Send Ready for Pickup"
                  : "Send Quote via WhatsApp"}
              </button>
            )}
          </Section>

          {/* ══ FAULT ═══════════════════════════════════════════════════ */}
          <Section label="Reported Fault">
            <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3.5 text-sm text-[#78350F] font-medium leading-relaxed">
              {isEditing ? (
                <textarea
                  name="fault"
                  rows={3}
                  value={formData.fault}
                  onChange={handleChange}
                  placeholder="Describe the reported fault…"
                  className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl text-sm text-[#78350F] font-medium leading-relaxed outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] resize-none transition-all"
                />
              ) : (
                job.fault || (
                  <span className="italic text-amber-400">
                    No fault description.
                  </span>
                )
              )}
            </div>
          </Section>

          {/* ══ FINANCES ════════════════════════════════════════════════ */}
          <Section label="Finances">
            <div className="grid grid-cols-3 gap-2.5 mb-3">
              <FinanceTile label="Quoted">
                {isEditing ? (
                  <input
                    name="quotedCost"
                    type="number"
                    value={formData.quotedCost}
                    onChange={handleChange}
                    className="inline-block w-full max-w-[76px] ml-0.5 px-1.5 py-0.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-lg text-sm font-black text-[#0F172A] text-center tabular-nums outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] focus:bg-white transition-all"
                  />
                ) : (
                  <span>{Number(job.quotedCost).toLocaleString()}</span>
                )}
              </FinanceTile>

              <FinanceTile label="Paid" color="emerald">
                <span>{totalPaid.toLocaleString()}</span>
              </FinanceTile>

              <FinanceTile
                label="Balance"
                color={balance > 0 ? "rose" : "emerald"}
              >
                <span>{balance.toLocaleString()}</span>
              </FinanceTile>
            </div>

            {/* Payment log */}
            {job.amountPaid.length > 0 && (
              <div className="mb-3 bg-white border border-slate-100 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest px-3.5 py-2 m-0 bg-slate-50/80">
                  Payment Log
                </p>
                {job.amountPaid.map(([amt, date], i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-3.5 py-2.5"
                  >
                    <span className="text-xs text-[#475569] font-medium tabular-nums">
                      {date}
                    </span>
                    <span className="text-sm font-bold text-emerald-700 tabular-nums">
                      +₦{Number(amt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Collect payment */}
            {(balance > 0 || job.quotedCost === 0) && (
              <CollectPayment
                onUpdateJob={onUpdateJob}
                job={job}
                balance={balance}
              />
            )}
          </Section>

          {/* ══ TASK CHECKLIST ══════════════════════════════════════════ */}
          <Section
            label="Repair Tasks"
            right={
              totalTasks > 0 ? (
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border tabular-nums ${
                    doneTasks === totalTasks
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-slate-100 text-slate-500 border-slate-200"
                  }`}
                >
                  {doneTasks}/{totalTasks}
                </span>
              ) : null
            }
          >
            {/* Progress bar */}
            {totalTasks > 0 && (
              <div className="mb-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${(doneTasks / totalTasks) * 100}%` }}
                />
              </div>
            )}

            {/* Task list */}
            <div className="flex flex-col gap-2 mb-3">
              {tasks.length === 0 ? (
                <p className="text-sm text-[#94A3B8] text-center py-6 m-0 italic">
                  No tasks yet — add steps for this repair below
                </p>
              ) : (
                tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={() => handleToggleTask(task.id)}
                    onDelete={() => handleDeleteTask(task.id)}
                  />
                ))
              )}
            </div>

            {/* Add task form */}
            <form onSubmit={handleAddTask} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Add a repair step…"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                className="flex-1 min-h-[48px] px-3.5 py-2 bg-white border border-[#CBD5E1] rounded-2xl text-sm text-[#0F172A] font-medium placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] transition-all"
              />
              <button
                type="submit"
                className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-2xl bg-[#0F172A] text-white active:scale-95 transition-all shadow-xs"
                aria-label="Add task"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </button>
            </form>
          </Section>

          {/* ══ DANGER ZONE ═════════════════════════════════════════════ */}
          <div className="mt-2 pb-2">
            {isEditing ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFormData(job);
                    setIsEditing(false);
                  }}
                  className="flex-1 min-h-[48px] px-4 py-2.5 bg-white border border-[#CBD5E1] hover:bg-slate-50 text-[#475569] font-bold text-sm rounded-2xl transition-all active:scale-[0.98] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 min-h-[48px] px-4 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm rounded-2xl shadow-md shadow-sky-600/25 transition-all active:scale-[0.98] cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <button
                onClick={handleDelete}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-2xl bg-white border border-rose-200 text-rose-600 font-bold text-sm active:scale-[0.98] transition-all hover:bg-rose-50"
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
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
                Delete This Job
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Sub-components ──────────────────────────────────────────────────────── */

function Section({ label, children, right }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2.5">
        <p className="text-[11px] font-bold text-[#475569] uppercase tracking-widest m-0">
          {label}
        </p>
        {right}
      </div>
      {children}
    </div>
  );
}

function InfoTile({ label, value, accent, isEditing, handleChange }) {
  return (
    <div
      className={`rounded-2xl p-3 border ${accent ? "bg-sky-50/60 border-sky-100" : "bg-white border-slate-100"}`}
    >
      <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest m-0 mb-0.5">
        {label}
      </p>
      {isEditing ? (
        <input
          type={accent ? "tel" : "text"}
          name={accent ? "phone" : "customerName"}
          value={value}
          onChange={handleChange}
          className={`w-full mt-1 px-2.5 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] focus:bg-white transition-all ${
            accent ? "text-sky-700 tabular-nums" : "text-[#0F172A]"
          }`}
        />
      ) : (
        <p
          className={`text-sm font-bold m-0 truncate ${accent ? "text-sky-700" : "text-[#0F172A]"}`}
        >
          {value}
        </p>
      )}
    </div>
  );
}

function FinanceTile({ label, children, color }) {
  const colorMap = {
    emerald: "text-emerald-700",
    rose: "text-rose-600",
    default: "text-[#0F172A]",
  };
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-3 text-center">
      <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest m-0 mb-1">
        {label}
      </p>
      <div
        className={`text-sm font-black tabular-nums m-0 ${colorMap[color] ?? colorMap.default}`}
      >
        ₦{children}
      </div>
    </div>
  );
}

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div
      className={`flex items-center gap-3 px-3.5 py-3 rounded-2xl border transition-all ${
        task.done ? "bg-slate-50 border-slate-100" : "bg-white border-slate-100"
      }`}
    >
      <button
        onClick={onToggle}
        className={`w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-all active:scale-90 ${
          task.done
            ? "bg-emerald-500 border-emerald-500"
            : "border-slate-300 bg-white"
        }`}
        aria-label={task.done ? "Mark undone" : "Mark done"}
      >
        {task.done && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        )}
      </button>
      <span
        className={`flex-1 text-sm font-medium leading-snug ${task.done ? "line-through text-slate-400" : "text-[#0F172A]"}`}
      >
        {task.text}
      </span>
      <button
        onClick={onDelete}
        className="text-slate-300 hover:text-rose-400 transition-colors p-1 active:scale-90"
        aria-label="Delete task"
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
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
