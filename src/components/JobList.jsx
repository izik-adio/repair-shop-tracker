import { useState } from "react";
import FilterBar from "./FilterBar";
import JobCard from "./JobCard";

export default function JobList({ jobs, onUpdateJob, settings }) {
  const statusList = ["bench", "quoted", "repair", "ready", "done", "shelf"];
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [filterValue, setFilterValue] = useState("all");

  // check for what jobs to display based on the selected status tab
  const visibleJobs =
    filterValue === "all"
      ? jobs
      : jobs.filter((job) => job.status === filterValue);

  return (
    <div className="flex flex-col gap-4">
      {/* display the status bar */}
      <FilterBar
        status={["all", ...statusList]}
        setFilterValue={setFilterValue}
        filterValue={filterValue}
      />

      <div className="flex flex-col gap-3.5">
        {visibleJobs.length === 0 ? (
          <div className="text-center py-12 px-4 bg-white rounded-2xl border border-dashed border-[#CBD5E1] text-[#475569] text-sm">
            <p className="font-semibold text-[#0F172A] text-base mb-1 m-0">
              No repairs found
            </p>
            <p className="text-xs text-[#475569] m-0">
              No jobs match the &quot;{filterValue}&quot; status filter.
            </p>
          </div>
        ) : (
          visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onUpdateJob={onUpdateJob}
              statusList={statusList}
              settings={settings}
            />
          ))
        )}
      </div>
    </div>
  );
}
