import { Zap, LayoutDashboard, BookOpen, User } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/courses", label: "Courses", Icon: BookOpen },
  { to: "/profile", label: "Profile", Icon: User },
];

export default function Navbar() {
  return (
    <nav className="sidebar">
      <div className="brand">
        <Zap size={22} strokeWidth={2.2} className="brand-icon" />
        <span className="brand-name">LearnSpace</span>
      </div>

      <ul className="nav-list">
        {navItems.map(({ to, label, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
