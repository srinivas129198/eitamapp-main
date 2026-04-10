import { useAuth } from "../../context/AuthContext";
import { employees, tasks, attendance } from "../../data/mockData";
import { CheckSquare, Clock, TrendingUp, Calendar } from "lucide-react";
import { useState } from "react";

const todayStr = new Date().toISOString().split("T")[0];

export default function EmpDashboard() {
  const { user } = useAuth();
  const emp = employees.find(e => e.id === user.id);
  const myTasks = tasks.filter(t => t.assignedTo === user.id);
  const myAtt = attendance.filter(a => a.employeeId === user.id);
  const todayAtt = myAtt.find(a => a.date === todayStr);
  const [checkedIn, setCheckedIn] = useState(!!todayAtt?.checkIn);
  const [checkInTime, setCheckInTime] = useState(todayAtt?.checkIn || null);

  const handleCheckIn = () => {
    const now = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
    setCheckInTime(now);
    setCheckedIn(true);
  };

  const completedTasks = myTasks.filter(t => t.status === "completed").length;
  const pendingTasks = myTasks.filter(t => t.status === "pending").length;
  const presentDays = myAtt.filter(a => a.status === "present" || a.status === "late").length;

  const statusBadge = (s) => ({ completed: "badge-green", "in-progress": "badge-blue", pending: "badge-yellow" }[s]);
  const priorityBadge = (p) => ({ high: "badge-red", medium: "badge-yellow", low: "badge-green" }[p]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Welcome */}
      <div className="card" style={{ background: "linear-gradient(135deg, rgba(91,138,240,0.12) 0%, rgba(91,240,196,0.05) 100%)", borderColor: "rgba(91,138,240,0.3)" }}>
        <div className="flex justify-between items-center" style={{ flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 800, marginBottom: 4 }}>
              Good {new Date().getHours() < 12 ? "Morning" : new Date().getHours() < 17 ? "Afternoon" : "Evening"}, {user.name.split(" ")[0]} 👋
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: 14 }}>{emp?.position} · {emp?.department}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            {!checkedIn ? (
              <div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>You haven't checked in yet</div>
                <button className="btn btn-primary" onClick={handleCheckIn}>
                  <Clock size={14} /> Check In Now
                </button>
              </div>
            ) : (
              <div>
                <div className="badge badge-green" style={{ fontSize: 12, marginBottom: 6 }}>✓ Checked In</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)" }}>at {checkInTime}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4">
        <div className="stat-card green">
          <CheckSquare size={18} style={{ color: "var(--success)" }} />
          <div className="stat-label">Completed</div>
          <div className="stat-value">{completedTasks}</div>
          <div className="stat-sub">tasks done</div>
        </div>
        <div className="stat-card blue">
          <TrendingUp size={18} style={{ color: "var(--accent)" }} />
          <div className="stat-label">In Progress</div>
          <div className="stat-value">{myTasks.filter(t => t.status === "in-progress").length}</div>
          <div className="stat-sub">active tasks</div>
        </div>
        <div className="stat-card red">
          <Clock size={18} style={{ color: "var(--danger)" }} />
          <div className="stat-label">Pending</div>
          <div className="stat-value">{pendingTasks}</div>
          <div className="stat-sub">need attention</div>
        </div>
        <div className="stat-card orange">
          <Calendar size={18} style={{ color: "var(--accent-2)" }} />
          <div className="stat-label">Days Present</div>
          <div className="stat-value">{presentDays}</div>
          <div className="stat-sub">this month</div>
        </div>
      </div>

      {/* My Tasks */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>My Tasks</div>
        </div>
        <div className="table-wrap" style={{ border: "none", borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Deadline</th>
              </tr>
            </thead>
            <tbody>
              {myTasks.length === 0 && (
                <tr><td colSpan={4} style={{ textAlign: "center", color: "var(--text-muted)", padding: 32 }}>No tasks assigned yet</td></tr>
              )}
              {myTasks.map(task => {
                const isOverdue = new Date(task.deadline) < new Date() && task.status !== "completed";
                return (
                  <tr key={task.id}>
                    <td>
                      <div style={{ fontWeight: 500, fontSize: 14 }}>{task.title}</div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{task.description}</div>
                    </td>
                    <td><span className={`badge ${priorityBadge(task.priority)}`}>{task.priority}</span></td>
                    <td><span className={`badge ${statusBadge(task.status)}`}>{task.status}</span></td>
                    <td style={{ fontSize: 13, color: isOverdue ? "var(--danger)" : "var(--text-muted)" }}>
                      {new Date(task.deadline).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                      {isOverdue && <div style={{ fontSize: 11 }}>Overdue</div>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
