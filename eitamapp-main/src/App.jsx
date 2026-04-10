import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Employees from "./pages/admin/Employees";
import Tasks from "./pages/admin/Tasks";
import Attendance from "./pages/admin/Attendance";
import Reports from "./pages/admin/Reports";
import Settings from "./pages/admin/Settings";
import EmpDashboard from "./pages/employee/EmpDashboard";
import EmpTasks from "./pages/employee/EmpTasks";
import EmpAttendance from "./pages/employee/EmpAttendance";
import EmpProfile from "./pages/employee/EmpProfile";

function AppInner() {
  const { user } = useAuth();
  const defaultPage = user?.role === "admin" ? "dashboard" : "emp-dashboard";
  const [activePage, setActivePage] = useState(defaultPage);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return <Login />;

  const adminPages = {
    dashboard: <AdminDashboard />,
    employees: <Employees />,
    tasks: <Tasks />,
    attendance: <Attendance />,
    reports: <Reports />,
    settings: <Settings />,
  };
  const empPages = {
    "emp-dashboard": <EmpDashboard />,
    "emp-tasks": <EmpTasks />,
    "emp-attendance": <EmpAttendance />,
    "emp-profile": <EmpProfile />,
  };

  const pages = user.role === "admin" ? adminPages : empPages;
  const currentPage = pages[activePage] || pages[defaultPage];

  const handleSetActive = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  return (
    <div className="app-layout">
      <Sidebar active={activePage} setActive={handleSetActive} mobileOpen={sidebarOpen} />
      <div className="main-content">
        <Topbar active={activePage} onMenuToggle={() => setSidebarOpen(s => !s)} />
        <div className="page-area">{currentPage}</div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
