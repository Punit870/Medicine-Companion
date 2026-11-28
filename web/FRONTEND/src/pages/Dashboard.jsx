import { useState } from "react";
import { Sparkles } from "lucide-react";

import DailyProgress from "../components/dashboard/DailyProgress";
import NextDose from "../components/dashboard/NextDose";
import MedicationTimeline from "../components/dashboard/MedicationTimeline";
import RefillAlerts from "../components/dashboard/RefillAlerts";

function Dashboard() {
  const [completed, setCompleted] = useState(2);
  const [doseTaken, setDoseTaken] = useState(false);

  const timelineItems = [
    {
      time: "8:00 AM",
      name: "Medication B",
      description: "Demo medication · 1 tablet",
      status: "done",
    },
    {
      time: "1:00 PM",
      name: "Medication C",
      description: "Demo medication · 1 tablet",
      status: "done",
    },
    {
      time: "8:00 PM",
      name: "Medication A",
      description: "Demo medication · 1 tablet",
      status: doseTaken ? "done" : "upcoming",
    },
    {
      time: "9:00 PM",
      name: "Medication D",
      description: "Demo medication · 1 tablet",
      status: "pending",
    },
  ];

  const refillItems = [
    {
      name: "Medication B",
      message: "Demo stock reminder · 3 days remaining",
    },
    {
      name: "Medication D",
      message: "Demo stock reminder · 5 days remaining",
    },
  ];

  const handleDoseTaken = () => {
    setDoseTaken(true);
    setCompleted((previous) => Math.min(previous + 1, 4));
  };

  return (
    <div className="dashboard">
      <section className="welcome-section">
        <div>
          <p className="eyebrow">YOUR HEALTH, YOUR ROUTINE</p>
          <h1>
            Good to see you! <span>👋</span>
          </h1>
          <p className="muted-text">
            Let's keep your medication routine on track today.
          </p>
        </div>

        <div className="welcome-decoration">
          <Sparkles size={25} />
        </div>
      </section>

      <div className="demo-note">
        These are sample medications and reminders for the interface demo.
      </div>

      <div className="dashboard-grid">
        <DailyProgress completed={completed} total={4} />

        <NextDose onTaken={handleDoseTaken} />
      </div>

      <div className="dashboard-lower-grid">
        <MedicationTimeline items={timelineItems} />
        <RefillAlerts items={refillItems} />
      </div>
    </div>
  );
}

export default Dashboard;
