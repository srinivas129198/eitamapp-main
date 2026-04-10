import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { attendance } from "../../data/mockData";
import { Clock } from "lucide-react";

const todayStr = new Date().toISOString().split("T")[0];

export default function EmpAttendance() {
  const { user } = useAuth();
  const myAtt = attendance.filter(a => a.employeeId === user.id);
  const todayRec = myAtt.find(a => a.date === todayStr);

  const [checkedIn, setCheckedIn] = useState(!!todayRec?.checkIn);
  const [checkedOut, setCheckedOut] = useState(!!todayRec?.checkOut);
  const [checkInTime, setCheckInTime] = useState(todayRec?.checkIn || null);
  const [checkOutTime, setCheckOutTime] = useState(todayRec?.checkOut || null);

  const now = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });

  const handleCheckIn = () => { setCheckInTime(now()); setCheckedIn(true); };
  const handleCheckOut = () => { setCheckOutTime(now()); setCheckedOut(true); };

  const hoursWorked = checkInTime && checkOutTime
    ? ((new Date(`2026-01-01T${checkOutTime}`) - new Date(`2026-01-01T${checkInTime}`)) / 3600000).toFixed(1)
    : null;

  const presentDays = myAtt.filter(a => a.status === "present" || a.status === "late").length;
  const absentDays = myAtt.filter(a => a.status === "absent").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Today's check-in */}
      <div className="card" style={{ background: "linear-gradient(135deg, rgba(91,138,240,0.1) 0%, transparent 100%)", borderColor: "rgba(91,138,240,0.25)" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
          Today's Attendance — {new Date().toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric" })}
        </div>
        <div className="grid-3" style={{ gap: 16 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>CHECK IN</div>
            {checkInTime
              ? <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "var(--success)" }}>{checkInTime}</div>
              : <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "var(--text-dim)" }}>--:--</div>}
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>CHECK OUT</div>
            {checkOutTime
              ? <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "var(--danger)" }}>{checkOutTime}</div>
              : <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "var(--text-dim)" }}>--:--</div>}
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>HOURS WORKED</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "var(--accent)" }}>
              {hoursWorked ? `${hoursWorked}h` : "--"}
            </div>
          </div>
        </div>
        <div className="flex gap-2" style={{ marginTop: 20 }}>
          <button className="btn btn-primary" onClick={handleCheckIn} disabled={checkedIn}>
            <Clock size={14} /> {checkedIn ? `Checked In at ${checkInTime}` : "Check In"}
          </button>
          <button className="btn btn-ghost" onClick={handleCheckOut} disabled={!checkedIn || checkedOut}>
            {checkedOut ? `Checked Out at ${checkOutTime}` : "Check Out"}
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid-3">
        <div className="stat-card green">
          <div className="stat-label">Days Present</div>
          <div className="stat-value">{presentDays}</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Days Absent</div>
          <div className="stat-value" style={{ color: "var(--danger)" }}>{absentDays}</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Attendance Rate</div>
          <div className="stat-value">{presentDays + absentDays > 0 ? Math.round((presentDays / (presentDays + absentDays)) * 100) : 0}%</div>
        </div>
      </div>

      {/* History */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Attendance History</div>
        </div>
        <div className="table-wrap" style={{ border: "none", borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {myAtt.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: "center", color: "var(--text-muted)", padding: 32 }}>No records yet</td></tr>
              )}
              {myAtt.map(rec => (
                <tr key={rec.id}>
                  <td style={{ fontSize: 13 }}>{new Date(rec.date).toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" })}</td>
                  <td style={{ fontSize: 13 }}>{rec.checkIn || "—"}</td>
                  <td style={{ fontSize: 13 }}>{rec.checkOut || "—"}</td>
                  <td style={{ fontSize: 13 }}>{rec.hoursWorked ? `${rec.hoursWorked}h` : "—"}</td>
                  <td>
                    <span className={`badge ${rec.status === "present" ? "badge-green" : rec.status === "late" ? "badge-yellow" : "badge-red"}`}>
                      {rec.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
