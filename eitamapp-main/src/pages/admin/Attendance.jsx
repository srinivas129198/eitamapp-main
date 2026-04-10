import { useState } from "react";
import { employees, attendance as initialAttendance } from "../../data/mockData";
import { Calendar, Download } from "lucide-react";

const todayStr = new Date().toISOString().split("T")[0];

export default function Attendance() {
  const [records, setRecords] = useState(initialAttendance);
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [filterEmp, setFilterEmp] = useState("");

  const dayRecords = records.filter(r => r.date === selectedDate);

  // Build full attendance for selected date (fill missing as absent)
  const fullDay = employees
    .filter(e => !filterEmp || e.id === parseInt(filterEmp))
    .map(emp => {
      const rec = dayRecords.find(r => r.employeeId === emp.id);
      return { emp, rec: rec || { status: "absent", checkIn: null, checkOut: null, hoursWorked: 0 } };
    });

  const presentCount = fullDay.filter(r => r.rec.status === "present").length;
  const lateCount = fullDay.filter(r => r.rec.status === "late").length;
  const absentCount = fullDay.filter(r => r.rec.status === "absent").length;
  const attendanceRate = Math.round(((presentCount + lateCount) / fullDay.length) * 100);

  const updateStatus = (empId, status) => {
    setRecords(prev => {
      const existing = prev.find(r => r.employeeId === empId && r.date === selectedDate);
      if (existing) {
        return prev.map(r => r.employeeId === empId && r.date === selectedDate ? { ...r, status } : r);
      } else {
        return [...prev, { id: Date.now(), employeeId: empId, date: selectedDate, checkIn: null, checkOut: null, status, hoursWorked: 0 }];
      }
    });
  };

  // Monthly summary per employee
  const monthlySummary = employees.map(emp => {
    const empRecs = records.filter(r => r.employeeId === emp.id);
    const present = empRecs.filter(r => r.status === "present" || r.status === "late").length;
    const absent = empRecs.filter(r => r.status === "absent").length;
    const totalHours = empRecs.reduce((s, r) => s + (r.hoursWorked || 0), 0);
    return { emp, present, absent, totalHours: totalHours.toFixed(1) };
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Summary stats */}
      <div className="grid-4">
        <div className="stat-card green">
          <div className="stat-label">Present</div>
          <div className="stat-value">{presentCount}</div>
        </div>
        <div className="stat-card yellow" style={{ "--yellow-c": "var(--warning)" }}>
          <div className="stat-label">Late</div>
          <div className="stat-value" style={{ color: "var(--warning)" }}>{lateCount}</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Absent</div>
          <div className="stat-value" style={{ color: "var(--danger)" }}>{absentCount}</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Attendance Rate</div>
          <div className="stat-value">{attendanceRate}%</div>
          <div className="progress-bar" style={{ marginTop: 6 }}>
            <div className="progress-fill" style={{ width: `${attendanceRate}%`, background: "var(--accent)" }} />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center" style={{ flexWrap: "wrap", gap: 12 }}>
        <div className="flex gap-1 items-center">
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <Calendar size={14} style={{ position: "absolute", left: 10, color: "var(--text-muted)" }} />
            <input type="date" className="form-input" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} style={{ paddingLeft: 32, width: 180 }} />
          </div>
          <select className="form-input" value={filterEmp} onChange={e => setFilterEmp(e.target.value)} style={{ width: 180 }}>
            <option value="">All Employees</option>
            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </div>
        <button className="btn btn-ghost">
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Daily Attendance Table */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>
            Daily Attendance — {new Date(selectedDate).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
        </div>
        <div className="table-wrap" style={{ borderRadius: 0, border: "none" }}>
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Hours</th>
                <th>Status</th>
                <th>Override</th>
              </tr>
            </thead>
            <tbody>
              {fullDay.map(({ emp, rec }) => (
                <tr key={emp.id}>
                  <td>
                    <div className="flex items-center gap-1">
                      <div className="avatar" style={{ background: "rgba(91,138,240,0.15)", color: "var(--accent)", width: 30, height: 30, fontSize: 11 }}>{emp.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13 }}>{emp.name}</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{emp.department}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>{rec.checkIn || <span style={{ color: "var(--text-dim)" }}>—</span>}</td>
                  <td style={{ fontSize: 13 }}>{rec.checkOut || <span style={{ color: "var(--text-dim)" }}>—</span>}</td>
                  <td style={{ fontSize: 13 }}>{rec.hoursWorked ? `${rec.hoursWorked}h` : <span style={{ color: "var(--text-dim)" }}>—</span>}</td>
                  <td>
                    <span className={`badge ${rec.status === "present" ? "badge-green" : rec.status === "late" ? "badge-yellow" : "badge-red"}`}>
                      {rec.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className="form-input"
                      value={rec.status}
                      onChange={e => updateStatus(emp.id, e.target.value)}
                      style={{ width: 120, padding: "4px 8px", fontSize: 12 }}
                    >
                      <option value="present">Present</option>
                      <option value="late">Late</option>
                      <option value="absent">Absent</option>
                      <option value="leave">On Leave</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Monthly Summary</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Cumulative attendance records</div>
        </div>
        <div className="table-wrap" style={{ borderRadius: 0, border: "none" }}>
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Days Present</th>
                <th>Days Absent</th>
                <th>Total Hours</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {monthlySummary.map(({ emp, present, absent, totalHours }) => {
                const rate = present + absent > 0 ? Math.round((present / (present + absent)) * 100) : 0;
                return (
                  <tr key={emp.id}>
                    <td>
                      <div className="flex items-center gap-1">
                        <div className="avatar" style={{ background: "rgba(91,138,240,0.15)", color: "var(--accent)", width: 30, height: 30, fontSize: 11 }}>{emp.avatar}</div>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{emp.name}</span>
                      </div>
                    </td>
                    <td style={{ color: "var(--success)", fontWeight: 600 }}>{present}</td>
                    <td style={{ color: "var(--danger)" }}>{absent}</td>
                    <td style={{ color: "var(--text-muted)" }}>{totalHours}h</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-bar" style={{ width: 80 }}>
                          <div className="progress-fill" style={{ width: `${rate}%`, background: rate > 80 ? "var(--success)" : rate > 60 ? "var(--warning)" : "var(--danger)" }} />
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
