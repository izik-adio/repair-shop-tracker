import { useEffect, useState } from "react";
import FilterBar from "./FilterBar";
import JobCard from "./JobCard";
import JobDetail from "./JobDetail";
import SearchJobs from "./SearchJobs";

export default function JobList({ jobs, setJobs, settings }) {
  const statusList = ["bench", "quoted", "repair", "ready", "done", "shelf"];
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [filterValue, setFilterValue] = useState("all");

  const selectedJob = jobs.find((j) => j.id === selectedJobId) ?? null;

  function onUpdateJob(id, status = "", pay = 0) {
    const today = new Date().toISOString().split("T")[0];
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === id
          ? {
              ...job,
              status: status || job.status,
              amountPaid:
                pay > 0 ? [...job.amountPaid, [pay, today]] : job.amountPaid,
            }
          : job,
      ),
    );
  }

  function handleDelete(currentJob) {
    localStorage.removeItem(currentJob.id);
    setJobs((prev) => prev.filter((j) => j.id !== currentJob.id));
    setSelectedJobId(null);
  }

  const [visibleJobs, setVisibleJobs] = useState("");

  useEffect(() => {
    setVisibleJobs(
      filterValue === "all"
        ? jobs
        : jobs.filter((job) => job.status === filterValue),
    );
  }, [filterValue, jobs]);

  // Count of jobs per status (and total for "all")
  const statusCounts = { all: jobs.length };
  for (const s of statusList) {
    statusCounts[s] = jobs.filter((j) => j.status === s).length;
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <FilterBar
          status={["all", ...statusList]}
          setFilterValue={setFilterValue}
          filterValue={filterValue}
          statusCounts={statusCounts}
        />

        <SearchJobs jobs={jobs} setVisibleJobs={setVisibleJobs} />

        <div className="flex flex-col gap-2.5">
          {visibleJobs.length === 0 ? (
            <div className="text-center py-14 px-4 bg-white rounded-2xl border border-dashed border-[#CBD5E1]">
              <p className="text-2xl mb-2">🔧</p>
              <p className="font-semibold text-[#0F172A] text-base mb-1 m-0">
                No repairs found
              </p>
              <p className="text-xs text-[#64748B] m-0">
                No jobs match the &quot;{filterValue}&quot; filter.
              </p>
            </div>
          ) : (
            visibleJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onClick={() => setSelectedJobId(job.id)}
              />
            ))
          )}
        </div>
      </div>

      {/* Full-screen job detail sheet */}
      {selectedJob && (
        <JobDetail
          job={selectedJob}
          onClose={() => setSelectedJobId(null)}
          onUpdateJob={onUpdateJob}
          onDelete={handleDelete}
          settings={settings}
        />
      )}
    </>
  );
}
