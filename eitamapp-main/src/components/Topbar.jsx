import { Bell, Menu, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const pageTitles = {
  dashboard: "Dashboard",
  employees: "Employees",
  tasks: "Task Manager",
  attendance: "Attendance",
  reports: "Reports",
  settings: "Settings",
  "emp-dashboard": "My Dashboard",
  "emp-tasks": "My Tasks",
  "emp-attendance": "My Attendance",
  "emp-profile": "My Profile",
};

export default function Topbar({ active, onMenuToggle }) {
  const { user } = useAuth();
  const [hasNotif] = useState(true);

  return (
    <div className="topbar">
      <div className="flex items-center gap-2">
        <button className="btn btn-ghost btn-sm" onClick={onMenuToggle} style={{ display: "none", padding: "6px" }} id="menu-btn">
          <Menu size={18} />
        </button>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>
            {pageTitles[active] || "EITAM"}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
            {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
          <Search size={14} style={{ position: "absolute", left: 10, color: "var(--text-muted)" }} />
          <input
            className="form-input"
            placeholder="Search..."
            style={{ paddingLeft: 32, width: 200, height: 36, fontSize: 13 }}
          />
        </div>

        <button className="btn btn-ghost btn-sm" style={{ position: "relative", padding: 8 }}>
          <Bell size={16} />
          {hasNotif && (
            <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, background: "var(--danger)", borderRadius: "50%", border: "1.5px solid var(--bg-card)" }} />
          )}
        </button>

        <div className="avatar" style={{ background: "rgba(91,138,240,0.15)", color: "var(--accent)", cursor: "pointer" }}>
          {user?.avatar}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #menu-btn { display: flex !important; }
        }
        @media (max-width: 600px) {
          input[placeholder="Search..."] { display: none; }
        }
      `}</style>
    </div>
  );
}
