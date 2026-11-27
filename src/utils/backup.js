const BACKUP_VERSION = 1;

/**
 * Collects jobs, settings, and per-job task lists from localStorage into a
 * versioned backup payload.
 */
export function createBackupPayload(jobs, settings) {
  const tasksByJobId = {};

  for (const job of jobs) {
    if (!job?.id) continue;
    try {
      const raw = localStorage.getItem(job.id);
      const parsed = raw ? JSON.parse(raw) : [];
      tasksByJobId[job.id] = Array.isArray(parsed) ? parsed : [];
    } catch {
      tasksByJobId[job.id] = [];
    }
  }

  return {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    jobs,
    settings,
    tasksByJobId,
  };
}

/**
 * Serializes the backup payload and triggers a browser JSON file download.
 */
export function downloadBackupJson(jobs, settings) {
  const payload = createBackupPayload(jobs, settings);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);

  const date = new Date().toISOString().slice(0, 10);
  const link = document.createElement("a");
  link.href = url;
  link.download = `repair-tracker-backup-${date}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/**
 * Parses and validates a JSON backup string, returning normalized restore data.
 */
export function parseAndValidateBackup(jsonText) {
  let data;
  try {
    data = JSON.parse(jsonText);
  } catch {
    throw new Error("Backup file is not valid JSON.");
  }

  if (
    !data ||
    typeof data !== "object" ||
    !Array.isArray(data.jobs) ||
    !data.settings ||
    typeof data.settings !== "object" ||
    Array.isArray(data.settings)
  ) {
    throw new Error("Invalid backup file format.");
  }

  const tasksByJobId = {};
  if (
    data.tasksByJobId &&
    typeof data.tasksByJobId === "object" &&
    !Array.isArray(data.tasksByJobId)
  ) {
    for (const [jobId, tasks] of Object.entries(data.tasksByJobId)) {
      if (Array.isArray(tasks)) {
        tasksByJobId[jobId] = tasks;
      }
    }
  }

  return {
    jobs: data.jobs,
    settings: data.settings,
    tasksByJobId,
  };
}

/**
 * Replaces per-job task entries in localStorage for a validated backup.
 * Callers should also update React state via setJobs and setSettings.
 */
export function applyBackupTasksToStorage(previousJobs, restored) {
  for (const oldJob of previousJobs) {
    if (oldJob?.id) {
      localStorage.removeItem(oldJob.id);
    }
  }

  for (const job of restored.jobs) {
    if (!job?.id) continue;
    const tasks = restored.tasksByJobId[job.id] ?? [];
    localStorage.setItem(job.id, JSON.stringify(tasks));
  }
}
