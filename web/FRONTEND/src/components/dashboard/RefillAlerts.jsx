import { PackageOpen, ChevronRight } from "lucide-react";

function RefillAlerts({ items }) {
  return (
    <section className="dashboard-card refill-card">
      <div className="card-heading">
        <div>
          <p className="eyebrow">STOCK REMINDERS</p>
          <h3>Refill alerts</h3>
        </div>

        <PackageOpen size={21} className="muted-icon" />
      </div>

      {items.map((item, index) => (
        <div className="refill-item" key={index}>
          <div>
            <strong>{item.name}</strong>
            <p>{item.message}</p>
          </div>

          <ChevronRight size={19} />
        </div>
      ))}
    </section>
  );
}

export default RefillAlerts;