/**
 * Sums all payment amounts from a job's payment log (`[[amount, date], ...]`).
 */
export function getTotalPaid(amountPaid = []) {
  return amountPaid.reduce((acc, pay) => acc + (Number(pay[0]) || 0), 0);
}

/**
 * Computes the remaining balance for a job.
 */
export function getJobBalance(job) {
  return (Number(job.quotedCost) || 0) - getTotalPaid(job.amountPaid);
}
