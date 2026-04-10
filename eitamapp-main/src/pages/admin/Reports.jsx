import { employees, tasks, attendance } from "../../data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

const tooltipStyle = { background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, color: "var(--text)" };

const deptData = ["Engineering", "Design", "Marketing", "HR"].map(d => ({
  dept: d,
  count: employees.filter(e => e.department === d).length,
})).filter(d => d.count > 0);

const taskStatusData = [
  { name: "Completed", value: tasks.filter(t => t.status === "completed").length, color: "var(--success)" },
  { name: "In Progress", value: tasks.filter(t => t.status === "in-progress").length, color: "var(--accent)" },
  { name: "Pending", value: tasks.filter(t => t.status === "pending").length, color: "var(--warning)" },
];

const priorityData = [
  { name: "High", value: tasks.filter(t => t.priority === "high").length },
  { name: "Medium", value: tasks.filter(t => t.priority === "medium").length },
  { name: "Low", value: tasks.filter(t => t.priority === "low").length },
];

const weeklyAttendance = [
  { day: "Mon", rate: 80 }, { day: "Tue", rate: 100 }, { day: "Wed", rate: 60 },
  { day: "Thu", rate: 100 }, { day: "Fri", rate: 80 }, { day: "Sat", rate: Math.round((attendance.filter(a => a.date === new Date().toISOString().split("T")[0] && (a.status === "present" || a.status === "late")).length / employees.length) * 100) },
];

export default function Reports() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div className="grid-4">
        <div className="stat-card blue">
          <div className="stat-label">Total Employees</div>
          <div className="stat-value">{employees.length}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Task Completion Rate</div>
          <div className="stat-value">{Math.round((tasks.filter(t => t.status === "completed").length / tasks.length) * 100)}%</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-label">Avg Attendance</div>
          <div className="stat-value">78%</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">High Priority Tasks</div>
          <div className="stat-value">{tasks.filter(t => t.priority === "high").length}</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Employees by Department</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={deptData}>
              <XAxis dataKey="dept" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="var(--accent)" radius={[6,6,0,0]} name="Employees" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Task Status Breakdown</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={taskStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {taskStatusData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {taskStatusData.map(d => (
                <div key={d.name} className="flex items-center gap-1">
                  <span className="dot" style={{ background: d.color }} />
                  <span style={{ fontSize: 13 }}>{d.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, marginLeft: 4 }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Weekly Attendance Trend (%)</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={weeklyAttendance}>
              <XAxis dataKey="day" tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`, "Attendance"]} />
              <Line type="monotone" dataKey="rate" stroke="var(--success)" strokeWidth={2.5} dot={{ fill: "var(--success)", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Task Priority Distribution</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={priorityData} layout="vertical">
              <XAxis type="number" tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} width={60} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" fill="var(--accent-2)" radius={[0,6,6,0]} name="Tasks" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Per-employee task table */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Employee Performance Summary</div>
        </div>
        <div className="table-wrap" style={{ border: "none", borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Assigned</th>
                <th>Completed</th>
                <th>In Progress</th>
                <th>Completion Rate</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => {
                const empTasks = tasks.filter(t => t.assignedTo === emp.id);
                const done = empTasks.filter(t => t.status === "completed").length;
                const inProg = empTasks.filter(t => t.status === "in-progress").length;
                const rate = empTasks.length > 0 ? Math.round((done / empTasks.length) * 100) : 0;
                return (
                  <tr key={emp.id}>
                    <td>
                      <div className="flex items-center gap-1">
                        <div className="avatar" style={{ background: "rgba(91,138,240,0.15)", color: "var(--accent)", width: 30, height: 30, fontSize: 11 }}>{emp.avatar}</div>
                        <span style={{ fontWeight: 500, fontSize: 13 }}>{emp.name}</span>
                      </div>
                    </td>
                    <td style={{ color: "var(--text-muted)", fontSize: 13 }}>{emp.department}</td>
                    <td style={{ fontWeight: 600 }}>{empTasks.length}</td>
                    <td style={{ color: "var(--success)", fontWeight: 600 }}>{done}</td>
                    <td style={{ color: "var(--accent)" }}>{inProg}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-bar" style={{ width: 80 }}>
                          <div className="progress-fill" style={{ width: `${rate}%`, background: rate > 60 ? "var(--success)" : "var(--warning)" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{rate}%</span>
                      </div>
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
