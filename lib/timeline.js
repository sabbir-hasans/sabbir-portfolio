// Turns the jobs in profile.js into positions, in percent, on a scale that ends today.
const toMonths = (value) => {
  const [year, month] = value.split('-').map(Number);
  return year * 12 + month - 1;
};

export function buildTimeline(jobs, today = new Date()) {
  const now = today.getFullYear() * 12 + today.getMonth() + 1; // the end of this month
  const oldest = Math.min(...jobs.map((job) => toMonths(job.start)));
  const from = Math.floor(oldest / 12) * 12;
  const percent = (months) => ((months - from) / (now - from)) * 100;

  const bars = jobs
    .map((job) => {
      const left = percent(toMonths(job.start));
      const right = percent(job.end ? toMonths(job.end) + 1 : now);
      return { ...job, left, right, width: right - left };
    })
    .reverse(); // oldest on top

  const years = [];
  for (let month = from; month < now; month += 12) years.push({ year: month / 12, left: percent(month) });
  const quarters = [];
  for (let month = from; month < now; month += 3) quarters.push(percent(month));
  return { bars, years, quarters };
}
