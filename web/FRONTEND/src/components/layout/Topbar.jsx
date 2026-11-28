import { useLocation } from "react-router-dom";
import { Bell } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const pageTitles = {
  "/": "Dashboard",
  "/assistant": "AI Assistant",
  "/schedule": "Medication Schedule",
  "/profile": "Your Profile",
};

function Topbar() {
  const { pathname } = useLocation();
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <header className="topbar">
      <div className="topbar-heading">
        <h2>{pageTitles[pathname] || "Medicine Companion"}</h2>
        <p>{today}</p>
      </div>

      <div className="topbar-actions">
        <ThemeToggle />

        <button className="notification-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="user-avatar">AS</div>
      </div>
    </header>
  );
}

export default Topbar;