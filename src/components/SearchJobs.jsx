import { useEffect, useRef, useState } from "react";

export default function SearchJobs({ jobs, setVisibleJobs }) {
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef(null);

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const filteredJobs = jobs.filter((job) => {
      const query = searchQuery.trim().toLowerCase();
      if (!query) return true;
      return Object.values(job).some((value) =>
        String(value).toLowerCase().includes(query),
      );
    });
    setVisibleJobs(filteredJobs);
  }, [searchQuery, jobs]);

  return (
    <div className="relative flex items-center">
      {/* Search icon */}
      <svg
        className="pointer-events-none absolute left-3.5 w-4 h-4 text-slate-400 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
        />
      </svg>

      <input
        ref={inputRef}
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setSearchQuery("")}
        placeholder="Search jobs…"
        className="w-full h-11 pl-10 pr-10 bg-white border border-[#CBD5E1] rounded-2xl text-sm text-[#0F172A] placeholder-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent transition-all"
      />

      {/* Clear button — only visible when there's text */}
      {searchQuery && (
        <button
          type="button"
          onClick={() => {
            setSearchQuery("");
            inputRef.current?.focus();
          }}
          className="absolute right-3 flex items-center justify-center w-5 h-5 rounded-full bg-slate-300 hover:bg-slate-400 text-white transition-colors"
          aria-label="Clear search"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
