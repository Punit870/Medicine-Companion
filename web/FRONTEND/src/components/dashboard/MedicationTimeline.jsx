import { Check, Clock3, Circle } from "lucide-react";

function MedicationTimeline({ items }) {
  const icons = {
    done: Check,
    upcoming: Clock3,
    pending: Circle,
  };

  return (
    <section className="dashboard-card timeline-card">
      <div className="card-heading">
        <div>
          <p className="eyebrow">YOUR MEDICATIONS</p>
          <h3>Today's timeline</h3>
        </div>
      </div>

      <div className="timeline">
        {items.map((item, index) => {
          const Icon = icons[item.status] || Circle;

          return (
            <div className="timeline-item" key={`${item.time}-${index}`}>
              <span className={`timeline-status ${item.status}`}>
                <Icon size={16} />
              </span>

              <div className="timeline-details">
                <strong>{item.name}</strong>
                <p>{item.description}</p>
              </div>

              <span className="timeline-time">{item.time}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MedicationTimeline;