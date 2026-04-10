import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { employees } from "../../data/mockData";
import { Save, User } from "lucide-react";

export default function EmpProfile() {
  const { user } = useAuth();
  const emp = employees.find(e => e.id === user.id) || {};
  const [form, setForm] = useState({
    name: emp.name || user.name,
    email: emp.email || user.email,
    phone: emp.phone || "",
    department: emp.department || "",
    position: emp.position || "",
  });
  const [saved, setSaved] = useState(false);
  const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState({});
  const [pwSaved, setPwSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handlePwSave = (e) => {
    e.preventDefault();
    const errs = {};
    if (!pwForm.current) errs.current = "Required";
    if (!pwForm.newPw || pwForm.newPw.length < 5) errs.newPw = "At least 5 characters";
    if (pwForm.newPw !== pwForm.confirm) errs.confirm = "Passwords don't match";
    if (Object.keys(errs).length) { setPwErrors(errs); return; }
    setPwErrors({});
    setPwSaved(true);
    setPwForm({ current: "", newPw: "", confirm: "" });
    setTimeout(() => setPwSaved(false), 2000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 700 }}>
      {/* Profile header */}
      <div className="card" style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <div className="avatar" style={{ width: 72, height: 72, fontSize: 26, background: "rgba(91,138,240,0.15)", color: "var(--accent)", border: "2px solid var(--accent)" }}>
          {user.avatar}
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 800 }}>{user.name}</div>
          <div style={{ color: "var(--text-muted)", fontSize: 14 }}>{emp.position} · {emp.department}</div>
          <div style={{ marginTop: 8 }}>
            <span className="badge badge-green">Active</span>
          </div>
        </div>
      </div>

      {/* Edit profile */}
      <div className="card">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
          <User size={16} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
          Personal Information
        </div>
        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input className="form-input" value={form.department} readOnly style={{ opacity: 0.6, cursor: "not-allowed" }} />
            </div>
            <div className="form-group">
              <label className="form-label">Position</label>
              <input className="form-input" value={form.position} readOnly style={{ opacity: 0.6, cursor: "not-allowed" }} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-primary" type="submit"><Save size={14} /> Save Profile</button>
            {saved && <span style={{ fontSize: 13, color: "var(--success)" }}>✓ Profile updated</span>}
          </div>
        </form>
      </div>

      {/* Change password */}
      <div className="card">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Change Password</div>
        <form onSubmit={handlePwSave} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { key: "current", label: "Current Password" },
            { key: "newPw", label: "New Password" },
            { key: "confirm", label: "Confirm New Password" },
          ].map(({ key, label }) => (
            <div className="form-group" key={key}>
              <label className="form-label">{label}</label>
              <input
                className="form-input"
                type="password"
                placeholder="••••••••"
                value={pwForm[key]}
                onChange={e => setPwForm(f => ({ ...f, [key]: e.target.value }))}
                style={{ maxWidth: 320 }}
              />
              {pwErrors[key] && <span className="form-error">{pwErrors[key]}</span>}
            </div>
          ))}
          <div className="flex items-center gap-2">
            <button className="btn btn-primary" type="submit"><Save size={14} /> Update Password</button>
            {pwSaved && <span style={{ fontSize: 13, color: "var(--success)" }}>✓ Password changed</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
