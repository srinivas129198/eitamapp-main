# EITAM - Integrated Employee Task & Attendance Manager

## Overview
EITAM (Integrated Employee Task & Attendance Manager) is a full-stack web application designed for managing employees, their daily tasks, and attendance. It provides distinct interfaces for Administrators and Employees, making workflow and attendance management seamless.

## Features
- **Authentication & Role-Based Access** (Admin & Employee)
- **Admin Dashboard**:
  - Employee Management (CRUD operations)
  - Task Assignment and Tracking
  - Attendance Monitoring
  - Generate Reports
- **Employee Dashboard**:
  - View Assigned Tasks
  - Mark Attendance
  - View Attendance History
  - Update Profile

## Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS / Vanilla CSS, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ORM)
- **Authentication**: JWT (JSON Web Tokens), bcryptjs

## Prerequisites
- Node.js (v18+)
- MongoDB connection string (Local or MongoDB Atlas)

## Getting Started

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd eitam-app
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Environment Setup**
   Create a \`.env\` file in the root directory and add:
   \`\`\`env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   \`\`\`

4. **Run the Application**
   Open two terminals:

   *Terminal 1 - Start the Backend server:*
   \`\`\`bash
   node backend/server.cjs
   \`\`\`

   *Terminal 2 - Start the Frontend (Vite):*
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Access the App:** Open your browser and go to \`http://localhost:5173\` (or the port Vite provides).

## Deployment Instructions

### Backend (Render / Vercel):
1. Create an account on Render or Vercel.
2. Connect your GitHub repository.
3. Set the Root Directory to \`backend\` (or configure the run command: \`node backend/server.cjs\`).
4. Add Environment Variables (\`MONGO_URI\`, \`JWT_SECRET\`).

### Frontend (Netlify / Vercel):
1. Connect your GitHub repository to Netlify/Vercel.
2. Build command: \`npm run build\`
3. Publish directory: \`dist\`
4. Add the deployed Backend URL to your frontend API calls.

## License
MIT License
