import { useState } from "react";
import { tasks as initialTasks, employees } from "../../data/mockData";
import { Plus, Search, X, Edit2, Trash2, CheckSquare } from "lucide-react";

const priorityOpts = ["high", "medium", "low"];
const statusOpts = ["pending", "in-progress", "completed"];

function TaskModal({ task, onClose, onSave }) {
  const isEdit = !!task?.id;
  const [form, setForm] = useState(task || { title: "", description: "", assignedTo: "", priority: "medium", status: "pending", deadline: "", tags: [] });
  const [errors, setErrors] = useState({});
  const [tagInput, setTagInput] = useState("");

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.assignedTo) e.assignedTo = "Assign to an employee";
    if (!form.deadline) e.deadline = "Deadline is required";
    return e;
  };

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      setForm(f => ({ ...f, tags: [...(f.tags || []), tagInput.trim().toLowerCase()] }));
      setTagInput("");
    }
  };
  const removeTag = (t) => setForm(f => ({ ...f, tags: f.tags.filter(x => x !== t) }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({ ...form, id: task?.id || Date.now(), assignedTo: parseInt(form.assignedTo), createdAt: task?.createdAt || new Date().toISOString().split("T")[0] });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 style={{ fontSize: 17 }}>{isEdit ? "Edit Task" : "New Task"}</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose} style={{ padding: 6 }}><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Task Title</label>
              <input className="form-input" placeholder="What needs to be done?" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-input" placeholder="Task details..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} style={{ resize: "vertical", minHeight: 70 }} />
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Assign To</label>
                <select className="form-input" value={form.assignedTo} onChange={e => setForm(f => ({ ...f, assignedTo: e.target.value }))}>
                  <option value="">Select Employee</option>
                  {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
                {errors.assignedTo && <span className="form-error">{errors.assignedTo}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Deadline</label>
                <input className="form-input" type="date" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} />
                {errors.deadline && <span className="form-error">{errors.deadline}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="form-input" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                  {priorityOpts.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  {statusOpts.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Tags (press Enter to add)</label>
              <input className="form-input" placeholder="e.g. frontend" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={addTag} />
              <div className="flex gap-1" style={{ flexWrap: "wrap", marginTop: 6 }}>
                {(form.tags || []).map(t => (
                  <span key={t} className="chip" style={{ cursor: "pointer" }} onClick={() => removeTag(t)}>{t} ×</span>
                ))}
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEdit ? "Save Changes" : "Create Task"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const priorityBadge = (p) => ({ high: "badge-red", medium: "badge-yellow", low: "badge-green" }[p]);
const statusBadge = (s) => ({ completed: "badge-green", "in-progress": "badge-blue", pending: "badge-yellow" }[s]);

export default function Tasks() {
  const [taskList, setTaskList] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [modal, setModal] = useState(null);

  const filtered = taskList.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) &&
    (!filterStatus || t.status === filterStatus) &&
    (!filterPriority || t.priority === filterPriority)
  );

  const handleSave = (task) => {
    setTaskList(prev => prev.find(t => t.id === task.id) ? prev.map(t => t.id === task.id ? task : t) : [...prev, task]);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this task?")) setTaskList(prev => prev.filter(t => t.id !== id));
  };

  const quickStatus = (id, status) => {
    setTaskList(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  // Kanban counts
  const counts = { pending: taskList.filter(t => t.status === "pending").length, "in-progress": taskList.filter(t => t.status === "in-progress").length, completed: taskList.filter(t => t.status === "completed").length };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Status chips */}
      <div className="flex gap-1">
        <div className="chip"><span className="dot dot-yellow" /> {counts.pending} Pending</div>
        <div className="chip"><span className="dot dot-blue" /> {counts["in-progress"]} In Progress</div>
        <div className="chip"><span className="dot dot-green" /> {counts.completed} Completed</div>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center" style={{ flexWrap: "wrap", gap: 12 }}>
        <div className="flex gap-1 items-center" style={{ flexWrap: "wrap" }}>
          <div style={{ position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input className="form-input" placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 32, width: 220 }} />
          </div>
          <select className="form-input" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 140 }}>
            <option value="">All Status</option>
            {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="form-input" value={filterPriority} onChange={e => setFilterPriority(e.target.value)} style={{ width: 140 }}>
            <option value="">All Priority</option>
            {priorityOpts.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <button className="btn btn-primary" onClick={() => setModal("new")}>
          <Plus size={16} /> New Task
        </button>
      </div>

      {/* Table */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Assigned To</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Deadline</th>
              <th>Tags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--text-muted)", padding: 32 }}>No tasks found</td></tr>
            )}
            {filtered.map(task => {
              const emp = employees.find(e => e.id === task.assignedTo);
              const isOverdue = new Date(task.deadline) < new Date() && task.status !== "completed";
              return (
                <tr key={task.id}>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: 14 }}>{task.title}</div>
                    {task.description && <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2, maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{task.description}</div>}
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <div className="avatar" style={{ background: "rgba(91,138,240,0.15)", color: "var(--accent)", width: 26, height: 26, fontSize: 10 }}>{emp?.avatar}</div>
                      <span style={{ fontSize: 13 }}>{emp?.name || "—"}</span>
                    </div>
                  </td>
                  <td><span className={`badge ${priorityBadge(task.priority)}`}>{task.priority}</span></td>
                  <td>
                    <select
                      className="form-input"
                      value={task.status}
                      onChange={e => quickStatus(task.id, e.target.value)}
                      style={{ width: 130, padding: "4px 8px", fontSize: 12 }}
                    >
                      {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ color: isOverdue ? "var(--danger)" : "var(--text-muted)", fontSize: 13 }}>
                    {new Date(task.deadline).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                    {isOverdue && <div style={{ fontSize: 11 }}>Overdue</div>}
                  </td>
                  <td>
                    <div className="flex gap-1" style={{ flexWrap: "wrap" }}>
                      {(task.tags || []).map(t => <span key={t} className="chip" style={{ fontSize: 11, padding: "2px 7px" }}>{t}</span>)}
                    </div>
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost btn-sm" onClick={() => setModal(task)} style={{ padding: "5px 8px" }}><Edit2 size={13} /></button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task.id)} style={{ padding: "5px 8px" }}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal && (
        <TaskModal
          task={modal === "new" ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
