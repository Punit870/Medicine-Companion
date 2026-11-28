import { CheckCircle2 } from "lucide-react";

function DailyProgress({ completed, total }) {
  const percentage = total ? (completed / total) * 100 : 0;

  return (
    <section className="dashboard-card progress-card">
      <div className="card-heading">
        <div>
          <p className="eyebrow">DAILY OVERVIEW</p>
          <h3>Today's progress</h3>
        </div>

        <div className="card-icon">
          <CheckCircle2 size={21} />
        </div>
      </div>

      <div className="progress-numbers">
        <strong>{completed}/{total}</strong>
        <span>doses completed</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="muted-text">
        {percentage === 100
          ? "Great work! All scheduled doses are complete."
          : "Keep going. You're making progress!"}
      </p>
    </section>
  );
}

export default DailyProgress;