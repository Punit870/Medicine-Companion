import { NavLink } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  MessageCircle,
  CalendarDays,
  UserRound,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "AI Assistant", path: "/assistant", icon: MessageCircle },
  { name: "Schedule", path: "/schedule", icon: CalendarDays },
  { name: "Profile", path: "/profile", icon: UserRound },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <HeartPulse size={23} />
        </div>
        <span>Medicine Companion</span>
      </div>

      <p className="nav-heading">MENU</p>

      <nav className="sidebar-nav">
        {navItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <Icon size={20} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-icon">
          <HeartPulse size={18} />
        </div>
        <div>
          <strong>Your health matters</strong>
          <p>Stay consistent, stay healthy.</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
