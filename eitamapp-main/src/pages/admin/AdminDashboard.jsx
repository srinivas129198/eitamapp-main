import { employees, tasks, attendance } from "../../data/mockData";
import { Users, CheckSquare, Clock, TrendingUp, ArrowRight, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const todayStr = new Date().toISOString().split("T")[0];
const todayAtt = attendance.filter(a => a.date === todayStr);
const presentCount = todayAtt.filter(a => a.status === "present" || a.status === "late").length;
const completedTasks = tasks.filter(t => t.status === "completed").length;
const pendingTasks = tasks.filter(t => t.status === "pending").length;
const inProgressTasks = tasks.filter(t => t.status === "in-progress").length;

const weeklyData = [
  { day: "Mon", present: 4, absent: 1 },
  { day: "Tue", present: 5, absent: 0 },
  { day: "Wed", present: 3, absent: 2 },
  { day: "Thu", present: 5, absent: 0 },
  { day: "Fri", present: 4, absent: 1 },
  { day: "Sat", present: presentCount, absent: employees.length - presentCount },
];

const taskTrend = [
  { week: "W1", completed: 3, created: 5 },
  { week: "W2", completed: 5, created: 4 },
  { week: "W3", completed: 2, created: 6 },
  { week: "W4", completed: completedTasks, created: tasks.length },
];

const tooltipStyle = { background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, color: "var(--text)" };

const priorityBadge = (p) => ({ high: "badge-red", medium: "badge-yellow", low: "badge-green" }[p]);
const statusBadge = (s) => ({ completed: "badge-green", "in-progress": "badge-blue", pending: "badge-yellow" }[s]);

export default function AdminDashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Stats */}
      <div className="grid-4">
        <div className="stat-card blue">
          <Users size={18} style={{ color: "var(--accent)" }} />
          <div className="stat-label">Total Employees</div>
          <div className="stat-value">{employees.length}</div>
          <div className="stat-sub">{employees.filter(e => e.status === "active").length} active</div>
        </div>
        <div className="stat-card green">
          <CheckSquare size={18} style={{ color: "var(--success)" }} />
          <div className="stat-label">Tasks Completed</div>
          <div className="stat-value">{completedTasks}</div>
          <div className="stat-sub">{inProgressTasks} in progress</div>
        </div>
        <div className="stat-card orange">
          <Clock size={18} style={{ color: "var(--accent-2)" }} />
          <div className="stat-label">Present Today</div>
          <div className="stat-value">{presentCount}</div>
          <div className="stat-sub">of {employees.length} employees</div>
        </div>
        <div className="stat-card red">
          <AlertCircle size={18} style={{ color: "var(--danger)" }} />
          <div className="stat-label">Pending Tasks</div>
          <div className="stat-value">{pendingTasks}</div>
          <div className="stat-sub">need attention</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid-2">
        <div className="card">
          <div className="flex justify-between items-center" style={{ marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Weekly Attendance</div>
              <div className="text-muted text-sm">Attendance overview this week</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData} barGap={2}>
              <XAxis dataKey="day" tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="present" fill="var(--accent)" radius={[4,4,0,0]} name="Present" />
              <Bar dataKey="absent" fill="var(--danger)" radius={[4,4,0,0]} name="Absent" opacity={0.6} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Task Progress</div>
            <div className="text-muted text-sm">Tasks created vs completed</div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={taskTrend}>
              <XAxis dataKey="week" tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="created" stroke="var(--accent)" strokeWidth={2} dot={{ fill: "var(--accent)", r: 4 }} name="Created" />
              <Line type="monotone" dataKey="completed" stroke="var(--success)" strokeWidth={2} dot={{ fill: "var(--success)", r: 4 }} name="Completed" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Tasks + Today's Attendance */}
      <div className="grid-2">
        <div className="card">
          <div className="flex justify-between items-center" style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Recent Tasks</div>
            <button className="btn btn-ghost btn-sm flex items-center gap-1">View All <ArrowRight size={12} /></button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {tasks.slice(0, 4).map(task => {
              const emp = employees.find(e => e.id === task.assignedTo);
              return (
                <div key={task.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{task.title}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{emp?.name}</div>
                  </div>
                  <span className={`badge ${priorityBadge(task.priority)}`}>{task.priority}</span>
                  <span className={`badge ${statusBadge(task.status)}`}>{task.status}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-center" style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Today's Attendance</div>
            <span className="badge badge-blue">{new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric" })}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {employees.map(emp => {
              const rec = todayAtt.find(a => a.employeeId === emp.id);
              const status = rec?.status || "absent";
              return (
                <div key={emp.id} className="flex items-center gap-1" style={{ padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <div className="avatar" style={{ background: "rgba(91,138,240,0.15)", color: "var(--accent)", width: 30, height: 30, fontSize: 11 }}>{emp.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{emp.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{rec?.checkIn ? `In: ${rec.checkIn}` : "Not checked in"}</div>
                  </div>
                  <span className={`badge ${status === "present" ? "badge-green" : status === "late" ? "badge-yellow" : "badge-red"}`}>{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
