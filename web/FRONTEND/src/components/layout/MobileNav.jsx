import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageCircle,
  CalendarDays,
  UserRound,
} from "lucide-react";

const navItems = [
  { name: "Home", path: "/", icon: LayoutDashboard },
  { name: "Assistant", path: "/assistant", icon: MessageCircle },
  { name: "Schedule", path: "/schedule", icon: CalendarDays },
  { name: "Profile", path: "/profile", icon: UserRound },
];

function MobileNav() {
  return (
    <nav className="mobile-nav">
      {navItems.map(({ name, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === "/"}
          className={({ isActive }) =>
            `mobile-nav-link ${isActive ? "active" : ""}`
          }
        >
          <Icon size={21} />
          <span>{name}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default MobileNav;
