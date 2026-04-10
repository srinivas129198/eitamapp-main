import { useAuth } from "../context/AuthContext";
import { LayoutDashboard, Users, CheckSquare, Calendar, BarChart2, Settings, LogOut, Clock, User } from "lucide-react";

const adminNav = [
  { section: "Overview", items: [
    { icon: LayoutDashboard, label: "Dashboard", key: "dashboard" },
    { icon: BarChart2, label: "Reports", key: "reports" },
  ]},
  { section: "Management", items: [
    { icon: Users, label: "Employees", key: "employees" },
    { icon: CheckSquare, label: "Tasks", key: "tasks" },
    { icon: Calendar, label: "Attendance", key: "attendance" },
  ]},
  { section: "System", items: [
    { icon: Settings, label: "Settings", key: "settings" },
  ]},
];

const employeeNav = [
  { section: "My Workspace", items: [
    { icon: LayoutDashboard, label: "Dashboard", key: "emp-dashboard" },
    { icon: CheckSquare, label: "My Tasks", key: "emp-tasks" },
    { icon: Clock, label: "Attendance", key: "emp-attendance" },
    { icon: User, label: "Profile", key: "emp-profile" },
  ]},
];

export default function Sidebar({ active, setActive, mobileOpen }) {
  const { user, logout } = useAuth();
  const nav = user?.role === "admin" ? adminNav : employeeNav;

  return (
    <div className={`sidebar${mobileOpen ? " open" : ""}`}>
      <div className="sidebar-logo">
        <div className="logo-mark">
          <div className="logo-icon">E</div>
          <div className="logo-text">EI<span>TAM</span></div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {nav.map(section => (
          <div key={section.section}>
            <div className="nav-section-label">{section.section}</div>
            {section.items.map(({ icon: Icon, label, key }) => (
              <button
                key={key}
                className={`nav-item${active === key ? " active" : ""}`}
                onClick={() => setActive(key)}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="flex items-center gap-1" style={{ marginBottom: 12, padding: "0 4px" }}>
          <div className="avatar" style={{ background: "rgba(91,138,240,0.15)", color: "var(--accent)", width: 32, height: 32, fontSize: 11 }}>
            {user?.avatar}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{user?.role}</div>
          </div>
        </div>
        <button className="nav-item" onClick={logout} style={{ color: "var(--danger)" }}>
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
