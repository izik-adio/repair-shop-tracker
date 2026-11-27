import { useState } from "react";

const initialFormState = {
  customerName: "",
  phone: "",
  deviceModel: "",
  fault: "",
  quotedCost: "",
  amountPaid: "",
  dateIn: "",
};

export default function QuickDropForm({ onAddJob, nextTapeTag }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialFormState);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function reset() {
    setFormData(initialFormState);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const today = new Date().toISOString().split("T")[0];

    const initialDeposit = Number(formData.amountPaid) || 0;

    const newJob = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `job-${Date.now()}`,
      tapeTag: nextTapeTag,
      customerName: formData.customerName.trim(),
      phone: formData.phone.trim(),
      deviceModel: formData.deviceModel.trim(),
      fault: formData.fault.trim(),
      status: "bench",
      quotedCost: Number(formData.quotedCost) || 0,
      amountPaid: initialDeposit > 0 ? [[initialDeposit, today]] : [],
      dateIn: new Date().toISOString().split("T")[0],
    };

    onAddJob(newJob);
    reset();
    setShowForm(false);
  }

  return showForm ? (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs modal-overlay">
      <div className="bg-white w-full max-w-[480px] rounded-t-3xl sm:rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-4 modal-sheet">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#0F172A] m-0">
                Quick Drop
              </h2>
              <span className="px-2 py-0.5 bg-slate-900 text-white text-[11px] font-black rounded-md tabular-nums">
                #{nextTapeTag}
              </span>
            </div>
            <p className="text-xs text-[#475569] m-0">
              Log incoming repair device
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="min-h-[48px] min-w-[48px] rounded-xl bg-[#F1F5F9] hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-all active:scale-[0.97] cursor-pointer"
            aria-label="Close"
          >
            <svg
              className="w-5 h-5 text-slate-600"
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

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#475569] uppercase tracking-wide">
            Name:
            <input
              required
              type="text"
              name="customerName"
              placeholder="e.g. Chinedu Okafor"
              value={formData.customerName}
              onChange={handleChange}
              className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl text-[#0F172A] text-sm font-normal normal-case focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white transition-all"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#475569] uppercase tracking-wide">
            Number
            <input
              required
              type="tel"
              name="phone"
              placeholder="e.g. 08031234567"
              value={formData.phone}
              onChange={handleChange}
              className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl text-[#0F172A] text-sm font-normal normal-case tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white transition-all"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#475569] uppercase tracking-wide">
            Device:
            <input
              required
              type="text"
              name="deviceModel"
              placeholder="e.g. HP EliteBook 840 G6"
              value={formData.deviceModel}
              onChange={handleChange}
              className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl text-[#0F172A] text-sm font-normal normal-case focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white transition-all"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#475569] uppercase tracking-wide">
            Fault:
            <textarea
              type="text"
              name="fault"
              rows={3}
              placeholder="e.g. No display, fan spinning"
              value={formData.fault}
              onChange={handleChange}
              className="w-full min-h-[80px] px-3.5 py-2.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl text-[#0F172A] text-sm font-normal normal-case focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white resize-none transition-all"
            ></textarea>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#475569] uppercase tracking-wide">
              Cost:
              <input
                required
                type="number"
                name="quotedCost"
                placeholder="₦0"
                value={formData.quotedCost}
                onChange={handleChange}
                className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl text-[#0F172A] text-sm font-semibold tabular-nums normal-case focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white transition-all"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#475569] uppercase tracking-wide">
              Paid:
              <input
                required
                type="number"
                name="amountPaid"
                placeholder="₦0"
                value={formData.amountPaid}
                onChange={handleChange}
                className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl text-[#0F172A] text-sm font-semibold tabular-nums normal-case focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white transition-all"
              />
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={reset}
              className="flex-1 min-h-[48px] px-4 py-2.5 bg-white border border-[#CBD5E1] hover:bg-slate-50 text-[#475569] font-bold text-sm rounded-xl transition-all active:scale-[0.97] cursor-pointer"
            >
              Reset
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[48px] px-4 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm rounded-xl shadow-md shadow-sky-600/25 transition-all active:scale-[0.97] cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : (
    <div className="fixed bottom-6 right-6 z-40 sm:bottom-8 sm:right-[max(1.5rem,calc((100vw-480px)/2+1.5rem))]">
      <button
        type="button"
        onClick={() => setShowForm(true)}
        className="min-h-[48px] h-14 px-6 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-base rounded-full shadow-lg shadow-sky-600/35 flex items-center gap-2 cursor-pointer transition-all duration-150 active:scale-[0.97]"
      >
        <svg
          className="w-5 h-5 shrink-0 stroke-[2.5]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
        <span>Quick Drop</span>
        <span className="sr-only">Add Job</span>
      </button>
    </div>
  );
}
