// frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar'; // <-- IMPORT NAVBAR
import Home from './pages/Home'; // <-- IMPORT HOME
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PoliceDashboard from './pages/PoliceDashboard';

function App() {
  return (
    <Router>
      {/* The Navbar will now sit at the top of EVERY page */}
      <Navbar /> 
      
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/police-dashboard" element={<PoliceDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;