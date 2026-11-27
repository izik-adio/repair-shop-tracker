import { useEffect, useState } from "react";
import FilterBar from "./FilterBar";
import JobCard from "./JobCard";
import JobDetail from "./JobDetail";

export default function JobList({ jobs, setJobs, settings }) {
  const statusList = ["bench", "quoted", "repair", "ready", "done", "shelf"];
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [filterValue, setFilterValue] = useState("all");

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

  const handleDelete = (currentJob) => {
    const deleteOpt = window.confirm(
      `Are you sure you'll like to delete ${currentJob.deviceModel}?`,
    );

    if (deleteOpt) {
      const newjobs = jobs.filter((job) => job.id !== currentJob.id);
      setJobs(newjobs);
      // remove the tasks attached to the job
      localStorage.removeItem(currentJob.id);
    }
  };

  function handleJobSelection(jobId) {
    setSelectedJobId(selectedJobId != jobId ? jobId : null);
  }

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
      {/* display the jobs based on the current status tab */}
      <div className="flex flex-col gap-3.5">
        {/* show nice message if there is no job fitting the status */}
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
          // show the jobs based of the status filter
          visibleJobs.map((job) =>
            // each job card
            {
              return (
                <div key={job.id}>
                  <JobCard
                    job={job}
                    onUpdateJob={onUpdateJob}
                    statusList={statusList}
                    settings={settings}
                    handleClick={() => handleJobSelection(job.id)}
                  >
                    <button
                      onClick={() => {
                        handleDelete(job);
                      }}
                    >
                      Delete icon
                    </button>
                  </JobCard>
                  <div>
                    {job.id === selectedJobId && (
                      <JobDetail job={job}>
                        <button onClick={() => handleJobSelection(job.id)}>
                          back arrow
                        </button>
                      </JobDetail>
                    )}
                  </div>
                </div>
              );
            },
          )
        )}
      </div>
    </div>
  );
}
