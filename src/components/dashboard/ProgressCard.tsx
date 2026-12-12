interface ProgressCardProps {
  completed: number;
  total: number;
}

export function ProgressCard({ completed, total }: ProgressCardProps) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <section aria-labelledby="progress-heading" className="rounded-xl border border-line bg-white py-2 px-5 shadow-card">
      <div className="flex items-baseline justify-between">
        <h2 id="progress-heading" className="text-base font-semibold text-ink">
          Overall Progress
        </h2>
        <span className="text-xl font-semibold text-ink">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Overall task completion"
        className="mt-3 h-2.5 overflow-hidden rounded-full bg-line"
      >
        <div className="h-full rounded-full bg-mint" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted">
        {completed} of {total} tasks completed
      </p>
    </section>
  );
}
