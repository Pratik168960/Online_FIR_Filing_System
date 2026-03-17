// frontend/src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  // Check if a user is logged in
  const user = JSON.parse(localStorage.getItem('user'));

  const onLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload(); // Refresh to update the navbar state
  };

  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      backgroundColor: 'var(--primary-blue)', 
      padding: '15px 30px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      
      {/* LEFT SIDE: Logo / Title */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 style={{ color: 'white', margin: 0, fontSize: '24px' }}>
          🛡️ FIR Portal
        </h2>
      </Link>

      {/* RIGHT SIDE: Links & Logout */}
      <div>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ color: 'white', fontWeight: 'bold' }}>
              {user.role === 'police' ? '👮‍♂️ Officer ' : '👤 '} {user.name}
            </span>
            <button 
              onClick={onLogout} 
              style={{ background: 'var(--danger-red)', padding: '8px 15px', width: 'auto' }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '15px' }}>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Register</Link>
          </div>
        )}
      </div>

    </nav>
  );
}

export default Navbar;