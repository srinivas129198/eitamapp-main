export const employees = [
  { id: 1, name: "Arjun Mehta", email: "arjun@eitam.dev", role: "employee", department: "Engineering", position: "Frontend Dev", avatar: "AM", status: "active", joinDate: "2024-01-15", phone: "+91 98765 43210" },
  { id: 2, name: "Priya Sharma", email: "priya@eitam.dev", role: "employee", department: "Design", position: "UI Designer", avatar: "PS", status: "active", joinDate: "2024-03-22", phone: "+91 87654 32109" },
  { id: 3, name: "Rohan Patel", email: "rohan@eitam.dev", role: "employee", department: "Engineering", position: "Backend Dev", avatar: "RP", status: "active", joinDate: "2023-11-10", phone: "+91 76543 21098" },
  { id: 4, name: "Sneha Joshi", email: "sneha@eitam.dev", role: "employee", department: "Marketing", position: "Content Writer", avatar: "SJ", status: "inactive", joinDate: "2024-06-01", phone: "+91 65432 10987" },
  { id: 5, name: "Dev Kapoor", email: "dev@eitam.dev", role: "employee", department: "Engineering", position: "DevOps", avatar: "DK", status: "active", joinDate: "2023-08-20", phone: "+91 54321 09876" },
];

export const tasks = [
  { id: 1, title: "Build login UI component", description: "Create a responsive login form with validation", assignedTo: 1, priority: "high", status: "in-progress", deadline: "2026-04-05", createdAt: "2026-03-20", tags: ["frontend", "auth"] },
  { id: 2, title: "Design onboarding flow", description: "Create wireframes for new user onboarding", assignedTo: 2, priority: "medium", status: "pending", deadline: "2026-04-10", createdAt: "2026-03-21", tags: ["design", "ux"] },
  { id: 3, title: "Set up MongoDB schemas", description: "Design database schemas for users and tasks", assignedTo: 3, priority: "high", status: "completed", deadline: "2026-03-30", createdAt: "2026-03-18", tags: ["backend", "db"] },
  { id: 4, title: "Write blog post on MERN", description: "Write a technical blog about MERN stack setup", assignedTo: 4, priority: "low", status: "pending", deadline: "2026-04-15", createdAt: "2026-03-22", tags: ["content"] },
  { id: 5, title: "Configure CI/CD pipeline", description: "Set up GitHub Actions for auto deployment", assignedTo: 5, priority: "high", status: "in-progress", deadline: "2026-04-02", createdAt: "2026-03-19", tags: ["devops"] },
  { id: 6, title: "Implement JWT middleware", description: "Add JWT auth middleware to all protected routes", assignedTo: 3, priority: "high", status: "completed", deadline: "2026-03-28", createdAt: "2026-03-17", tags: ["backend", "auth"] },
  { id: 7, title: "Mobile responsive fixes", description: "Fix layout issues on mobile screens", assignedTo: 1, priority: "medium", status: "pending", deadline: "2026-04-08", createdAt: "2026-03-22", tags: ["frontend"] },
];

const today = new Date().toISOString().split("T")[0];
export const attendance = [
  { id: 1, employeeId: 1, date: today, checkIn: "09:02", checkOut: "18:15", status: "present", hoursWorked: 9.2 },
  { id: 2, employeeId: 2, date: today, checkIn: "09:30", checkOut: null, status: "present", hoursWorked: null },
  { id: 3, employeeId: 3, date: today, checkIn: null, checkOut: null, status: "absent", hoursWorked: 0 },
  { id: 4, employeeId: 5, date: today, checkIn: "10:00", checkOut: "19:00", status: "late", hoursWorked: 9 },
  // Past records
  { id: 5, employeeId: 1, date: "2026-03-20", checkIn: "09:00", checkOut: "18:00", status: "present", hoursWorked: 9 },
  { id: 6, employeeId: 2, date: "2026-03-20", checkIn: "09:15", checkOut: "18:30", status: "present", hoursWorked: 9.25 },
  { id: 7, employeeId: 3, date: "2026-03-20", checkIn: "09:05", checkOut: "18:10", status: "present", hoursWorked: 9.1 },
  { id: 8, employeeId: 1, date: "2026-03-19", checkIn: "09:00", checkOut: "18:00", status: "present", hoursWorked: 9 },
  { id: 9, employeeId: 2, date: "2026-03-19", checkIn: null, checkOut: null, status: "absent", hoursWorked: 0 },
];

export const departments = ["Engineering", "Design", "Marketing", "HR", "Finance", "Operations"];
export const positions = ["Frontend Dev", "Backend Dev", "DevOps", "UI Designer", "UX Researcher", "Content Writer", "HR Manager", "Product Manager"];

export const avatarColors = {
  AM: { bg: "rgba(91,138,240,0.2)", color: "#5b8af0" },
  PS: { bg: "rgba(240,91,122,0.2)", color: "#f05b7a" },
  RP: { bg: "rgba(91,240,196,0.2)", color: "#5bf0c4" },
  SJ: { bg: "rgba(240,160,91,0.2)", color: "#f0a05b" },
  DK: { bg: "rgba(240,200,91,0.2)", color: "#f0c85b" },
};
