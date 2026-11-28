export default function FilterBar({
  status,
  setFilterValue,
  filterValue,
  statusCounts,
}) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 no-scrollbar">
      {status.map((s) => {
        const isActive = filterValue === s;
        const count = statusCounts?.[s] ?? 0;
        return (
          <button
            key={s}
            onClick={(e) => setFilterValue(e.target.value)}
            value={s}
            style={{ textTransform: "capitalize" }}
            className={`min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold ${count === 0 ? "opacity-50" : ""} whitespace-nowrap transition-all duration-150 active:scale-[0.97] cursor-pointer border ${
              isActive
                ? "bg-[#0284C7] text-white border-[#0284C7] shadow-sm"
                : "bg-white text-[#475569] border-[#CBD5E1] hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {s} ({count})
          </button>
        );
      })}
    </div>
  );
}
