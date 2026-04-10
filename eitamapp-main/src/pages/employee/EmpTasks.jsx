import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { tasks as allTasks } from "../../data/mockData";

const statusBadge = (s) => ({ completed: "badge-green", "in-progress": "badge-blue", pending: "badge-yellow" }[s]);
const priorityBadge = (p) => ({ high: "badge-red", medium: "badge-yellow", low: "badge-green" }[p]);

export default function EmpTasks() {
  const { user } = useAuth();
  const [taskList, setTaskList] = useState(allTasks.filter(t => t.assignedTo === user.id));
  const [filter, setFilter] = useState("all");

  const filtered = taskList.filter(t => filter === "all" || t.status === filter);

  const updateStatus = (id, status) => {
    setTaskList(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Filter tabs */}
      <div className="flex gap-1" style={{ borderBottom: "1px solid var(--border)", paddingBottom: 12 }}>
        {["all", "pending", "in-progress", "completed"].map(s => (
          <button
            key={s}
            className={`btn ${filter === s ? "btn-primary" : "btn-ghost"} btn-sm`}
            onClick={() => setFilter(s)}
          >
            {s === "all" ? "All Tasks" : s.replace("-", " ").replace(/\b\w/g, c => c.toUpperCase())}
            <span className="badge" style={{ background: "rgba(255,255,255,0.1)", color: "inherit", fontSize: 10, padding: "1px 6px" }}>
              {s === "all" ? taskList.length : taskList.filter(t => t.status === s).length}
            </span>
          </button>
        ))}
      </div>

      {/* Task cards */}
      {filtered.length === 0 && (
        <div className="card" style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>
          No tasks in this category
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(task => {
          const isOverdue = new Date(task.deadline) < new Date() && task.status !== "completed";
          return (
            <div key={task.id} className="card" style={{ padding: "18px 20px" }}>
              <div className="flex justify-between items-center" style={{ flexWrap: "wrap", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-1" style={{ marginBottom: 6, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>{task.title}</span>
                    <span className={`badge ${priorityBadge(task.priority)}`}>{task.priority}</span>
                    <span className={`badge ${statusBadge(task.status)}`}>{task.status}</span>
                    {isOverdue && <span className="badge badge-red">Overdue</span>}
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 10 }}>{task.description}</p>
                  <div className="flex gap-1" style={{ flexWrap: "wrap" }}>
                    {(task.tags || []).map(t => <span key={t} className="chip" style={{ fontSize: 11 }}>{t}</span>)}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end", minWidth: 160 }}>
                  <div style={{ fontSize: 12, color: isOverdue ? "var(--danger)" : "var(--text-muted)" }}>
                    Due: {new Date(task.deadline).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                  <select
                    className="form-input"
                    value={task.status}
                    onChange={e => updateStatus(task.id, e.target.value)}
                    style={{ width: 150, fontSize: 12, padding: "6px 10px" }}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
