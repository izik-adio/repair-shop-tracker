import { useState } from "react";

export default function CollectPayment({ onUpdateJob, job, balance }) {
  const [paymentAmount, setPaymentAmount] = useState("");
  const [error, setError] = useState("");

  function handlePay() {
    const today = new Date().toISOString().split("T")[0];
    const amount = Number(paymentAmount);

    if (!paymentAmount || isNaN(amount) || amount <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    if (amount < 100) {
      setError("Minimum payment is ₦100");
      return;
    }
    if (amount > balance) {
      setError(`Cannot exceed balance (₦${balance.toLocaleString()})`);
      return;
    }

    onUpdateJob(job.id, {
      amountPaid: [...job.amountPaid, [amount, today]],
    });
    setPaymentAmount("");
    setError("");
  }

  function handleInputChange(e) {
    setPaymentAmount(e.target.value);
    if (error) setError("");
  }

  return (
    <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-semibold text-[#475569] uppercase tracking-wide">
        <span>Add Payment:</span>
        <span className="text-[11px] text-[#475569] font-normal normal-case">
          Remaining: ₦{balance.toLocaleString()}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="₦0"
          value={paymentAmount}
          onChange={handleInputChange}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handlePay();
            }
          }}
          className={`w-full min-h-[48px] px-3.5 py-2 bg-[#F1F5F9] border rounded-xl text-[#0F172A] text-sm font-semibold tabular-nums outline-none transition-all ${
            error
              ? "border-rose-400 focus:ring-2 focus:ring-rose-400 focus:bg-white"
              : "border-[#CBD5E1] focus:ring-2 focus:ring-[#0284C7] focus:bg-white"
          }`}
        />
        <button
          type="button"
          onClick={handlePay}
          className="min-h-[48px] min-w-[48px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold rounded-xl flex items-center justify-center shadow-xs active:scale-[0.97] transition-all cursor-pointer shrink-0"
          aria-label="Submit Payment"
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
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </button>
      </div>

      {error && (
        <p className="text-xs font-semibold text-rose-600 m-0 animate-in fade-in">
          {error}
        </p>
      )}
    </div>
  );
}
