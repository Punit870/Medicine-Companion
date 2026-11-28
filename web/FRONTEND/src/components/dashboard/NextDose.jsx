import { useState } from "react";
import { Clock3, Check, BellRing } from "lucide-react";

function NextDose({ onTaken }) {
  const [taken, setTaken] = useState(false);
  const [reminded, setReminded] = useState(false);

  const handleTaken = () => {
    setTaken(true);
    setReminded(false);
    onTaken();
  };

  return (
    <section className="dashboard-card next-dose-card">
      <p className="eyebrow">UPCOMING MEDICATION</p>

      <div className="next-dose-time">
        <Clock3 size={18} />
        <span>8:00 PM</span>
      </div>

      <h3>Medication A</h3>
      <p className="muted-text">Demo medication · 1 tablet</p>

      {taken ? (
        <div className="dose-success">
          <Check size={18} />
          Marked as taken
        </div>
      ) : (
        <div className="dose-actions">
          <button className="primary-button" onClick={handleTaken}>
            <Check size={17} />
            Mark as taken
          </button>

          <button
            className="secondary-button"
            onClick={() => setReminded(true)}
          >
            <BellRing size={17} />
            Remind later
          </button>
        </div>
      )}

      {reminded && !taken && (
        <p className="reminder-message">Reminder marked for later.</p>
      )}
    </section>
  );
}

export default NextDose;
