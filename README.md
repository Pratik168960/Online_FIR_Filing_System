# 🛡️ Online FIR Management System

A full-stack web application that digitizes the process of filing and managing First Information Reports (FIRs). This platform provides a secure portal for citizens to register complaints and a dedicated dashboard for law enforcement to track and update active investigations.

## ✨ Features
* **Role-Based Access Control (RBAC):** Distinct dashboards and permissions for 'Citizens' and 'Police'.
* **Secure Authentication:** User registration and login utilizing bcrypt for password hashing and JSON Web Tokens (JWT) for secure session management.
* **Citizen Portal:** Users can easily file new FIRs and track the real-time status of their past complaints.
* **Police Headquarters Dashboard:** Law enforcement officials can view all system-wide FIRs, filter them by status, and update cases (Pending -> Investigating -> Closed).
* **Responsive UI:** Clean, modern interface built with React and custom CSS variables.

## 🛠️ Tech Stack
* **Frontend:** React.js, Vite, React Router, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Security:** JWT, bcryptjs, CORS

## 🚀 How to Run Locally

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/yourusername/Online_FIR_Filing_System.git
cd Online_FIR_Filing_System
\`\`\`

### 2. Setup the Backend
\`\`\`bash
cd backend
npm install
\`\`\`
Create a `.env` file in the `backend` folder and add your environment variables:
\`\`\`text
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
\`\`\`
Start the backend server:
\`\`\`bash
node server.js
\`\`\`

### 3. Setup the Frontend
Open a new terminal window:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

### 4. View the App
Open your browser and navigate to `http://localhost:5173`