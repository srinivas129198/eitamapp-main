import { useState } from "react";
import { Save } from "lucide-react";

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    companyName: "EITAM Technologies",
    workStartTime: "09:00",
    workEndTime: "18:00",
    lateThreshold: "15",
    allowSelfCheckIn: true,
    emailNotifications: true,
    taskReminders: true,
    timezone: "Asia/Kolkata",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggle = (key) => setForm(f => ({ ...f, [key]: !f[key] }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 700 }}>
      <div className="card">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Company Settings</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Company Name</label>
            <input className="form-input" value={form.companyName} onChange={e => setForm(f => ({ ...f, companyName: e.target.value }))} />
          </div>
          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Work Start Time</label>
              <input className="form-input" type="time" value={form.workStartTime} onChange={e => setForm(f => ({ ...f, workStartTime: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Work End Time</label>
              <input className="form-input" type="time" value={form.workEndTime} onChange={e => setForm(f => ({ ...f, workEndTime: e.target.value }))} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Late Threshold (minutes)</label>
            <input className="form-input" type="number" value={form.lateThreshold} onChange={e => setForm(f => ({ ...f, lateThreshold: e.target.value }))} style={{ maxWidth: 160 }} />
          </div>
          <div className="form-group">
            <label className="form-label">Timezone</label>
            <select className="form-input" value={form.timezone} onChange={e => setForm(f => ({ ...f, timezone: e.target.value }))} style={{ maxWidth: 280 }}>
              <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
              <option value="UTC">UTC</option>
              <option value="America/New_York">America/New_York (EST)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Feature Toggles</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { key: "allowSelfCheckIn", label: "Allow Employee Self Check-In", desc: "Employees can check in/out from their panel" },
            { key: "emailNotifications", label: "Email Notifications", desc: "Send task assignment and deadline emails" },
            { key: "taskReminders", label: "Task Deadline Reminders", desc: "Notify employees 24h before deadlines" },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex justify-between items-center" style={{ padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{label}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{desc}</div>
              </div>
              <div className={`switch ${form[key] ? "on" : ""}`} onClick={() => toggle(key)} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="btn btn-primary" onClick={handleSave}>
          <Save size={15} /> Save Settings
        </button>
        {saved && <span style={{ fontSize: 13, color: "var(--success)" }}>✓ Settings saved</span>}
      </div>
    </div>
  );
}
