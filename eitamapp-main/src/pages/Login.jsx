import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff, Loader } from "lucide-react";

export default function Login() {
  const { login, error, setError } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 5) e.password = "At least 5 characters";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    login(form.email, form.password);
    setLoading(false);
  };

  const setDemo = (role) => {
    if (role === "admin") setForm({ email: "admin@eitam.dev", password: "admin123" });
    else setForm({ email: "arjun@eitam.dev", password: "emp123" });
    setErrors({});
    setError("");
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" />

      {/* Decorative orbs */}
      <div style={{ position: "absolute", top: "15%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(91,138,240,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "15%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(91,240,196,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div className="auth-card">
        {/* Logo */}
        <div className="flex items-center gap-1" style={{ marginBottom: 32, justifyContent: "center" }}>
          <div className="logo-icon" style={{ width: 42, height: 42, fontSize: 20 }}>E</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 800 }}>
            EI<span style={{ color: "var(--accent)" }}>TAM</span>
          </div>
        </div>

        <div className="card" style={{ boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, marginBottom: 4 }}>Welcome back</h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Sign in to your workspace</p>
          </div>

          {/* Demo quick-fill */}
          <div className="flex gap-1" style={{ marginBottom: 20 }}>
            <button className="btn btn-ghost btn-sm" style={{ flex: 1, fontSize: 12 }} onClick={() => setDemo("admin")}>
              Demo Admin
            </button>
            <button className="btn btn-ghost btn-sm" style={{ flex: 1, fontSize: 12 }} onClick={() => setDemo("employee")}>
              Demo Employee
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div className="divider" />
            <span style={{ fontSize: 12, color: "var(--text-dim)", whiteSpace: "nowrap" }}>or sign in manually</span>
            <div className="divider" />
          </div>

          {error && (
            <div style={{ background: "rgba(240,91,122,0.1)", border: "1px solid rgba(240,91,122,0.3)", borderRadius: "var(--radius-sm)", padding: "10px 14px", fontSize: 13, color: "var(--danger)", marginBottom: 16 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                placeholder="you@company.dev"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: "relative" }}>
                <input
                  className="form-input"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  style={{ paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(s => !s)}
                  style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", display: "flex" }}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button className="btn btn-primary w-full" type="submit" disabled={loading} style={{ marginTop: 4, justifyContent: "center" }}>
              {loading ? <Loader size={16} className="animate-spin" /> : null}
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p style={{ marginTop: 20, fontSize: 12, color: "var(--text-dim)", textAlign: "center" }}>
            Integrated Employee Task & Attendance Manager — AWT Project
          </p>
        </div>
      </div>
    </div>
  );
}
