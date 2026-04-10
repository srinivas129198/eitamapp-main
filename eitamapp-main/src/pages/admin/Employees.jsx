import { useState } from "react";
import { employees as initialEmployees, departments, positions, avatarColors } from "../../data/mockData";
import { Plus, Search, Edit2, Trash2, X } from "lucide-react";

function EmployeeModal({ employee, onClose, onSave }) {
  const isEdit = !!employee?.id;
  const [form, setForm] = useState(employee || { name: "", email: "", department: "", position: "", phone: "", status: "active" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.department) e.department = "Department is required";
    if (!form.position) e.position = "Position is required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const initials = form.name.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase();
    onSave({ ...form, id: employee?.id || Date.now(), avatar: initials, joinDate: employee?.joinDate || new Date().toISOString().split("T")[0] });
    onClose();
  };

  const field = (key, label, type = "text", opts = null) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {opts ? (
        <select className="form-input" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}>
          <option value="">Select {label}</option>
          {opts.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input className="form-input" type={type} placeholder={label} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
      )}
      {errors[key] && <span className="form-error">{errors[key]}</span>}
    </div>
  );

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 style={{ fontSize: 17 }}>{isEdit ? "Edit Employee" : "Add Employee"}</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose} style={{ padding: 6 }}><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2" style={{ gap: 12 }}>
              {field("name", "Full Name")}
              {field("email", "Email", "email")}
              {field("department", "Department", "text", departments)}
              {field("position", "Position", "text", positions)}
              {field("phone", "Phone Number", "tel")}
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEdit ? "Save Changes" : "Add Employee"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Employees() {
  const [emps, setEmps] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("");
  const [modal, setModal] = useState(null); // null | "add" | employee object

  const filtered = emps.filter(e =>
    (e.name.toLowerCase().includes(search.toLowerCase()) || e.email.toLowerCase().includes(search.toLowerCase())) &&
    (!dept || e.department === dept)
  );

  const handleSave = (emp) => {
    setEmps(prev => prev.find(e => e.id === emp.id) ? prev.map(e => e.id === emp.id ? emp : e) : [...prev, emp]);
  };

  const handleDelete = (id) => {
    if (confirm("Remove this employee?")) setEmps(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Controls */}
      <div className="flex justify-between items-center" style={{ flexWrap: "wrap", gap: 12 }}>
        <div className="flex gap-1 items-center" style={{ flexWrap: "wrap" }}>
          <div style={{ position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input className="form-input" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 32, width: 220 }} />
          </div>
          <select className="form-input" value={dept} onChange={e => setDept(e.target.value)} style={{ width: 160 }}>
            <option value="">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <button className="btn btn-primary" onClick={() => setModal("add")}>
          <Plus size={16} /> Add Employee
        </button>
      </div>

      {/* Summary chips */}
      <div className="flex gap-1" style={{ flexWrap: "wrap" }}>
        <div className="chip"><span className="dot dot-green" /> {emps.filter(e => e.status === "active").length} Active</div>
        <div className="chip"><span className="dot dot-red" /> {emps.filter(e => e.status === "inactive").length} Inactive</div>
        {departments.map(d => {
          const count = emps.filter(e => e.department === d).length;
          if (!count) return null;
          return <div className="chip" key={d}>{d}: {count}</div>;
        })}
      </div>

      {/* Table */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Position</th>
              <th>Join Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign: "center", color: "var(--text-muted)", padding: 32 }}>No employees found</td></tr>
            )}
            {filtered.map(emp => {
              const colors = avatarColors[emp.avatar] || { bg: "rgba(91,138,240,0.15)", color: "var(--accent)" };
              return (
                <tr key={emp.id}>
                  <td>
                    <div className="flex items-center gap-1">
                      <div className="avatar" style={{ background: colors.bg, color: colors.color }}>{emp.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 14 }}>{emp.name}</div>
                        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{emp.department}</td>
                  <td style={{ color: "var(--text-muted)" }}>{emp.position}</td>
                  <td style={{ color: "var(--text-muted)" }}>{new Date(emp.joinDate).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</td>
                  <td><span className={`badge ${emp.status === "active" ? "badge-green" : "badge-red"}`}>{emp.status}</span></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost btn-sm" onClick={() => setModal(emp)} style={{ padding: "5px 8px" }}><Edit2 size={13} /></button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.id)} style={{ padding: "5px 8px" }}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal && (
        <EmployeeModal
          employee={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
