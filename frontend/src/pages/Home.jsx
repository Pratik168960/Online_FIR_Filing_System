// frontend/src/pages/Home.jsx
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '60px', padding: '20px' }}>
      
      <h1 style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '20px' }}>
        Welcome to the Online FIR Portal
      </h1>
      
      <p style={{ fontSize: '1.2rem', color: '#555', maxWidth: '700px', margin: '0 auto 40px auto', lineHeight: '1.6' }}>
        A secure, fast, and transparent way for citizens to file First Information Reports (FIRs) 
        and for law enforcement to track, update, and manage active investigations in real-time.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <Link to="/register" style={{ textDecoration: 'none' }}>
          <button style={{ padding: '15px 30px', fontSize: '1.1rem', width: 'auto' }}>
            File a Complaint (Register)
          </button>
        </Link>
        
        <Link to="/login" style={{ textDecoration: 'none' }}>
          <button style={{ 
            padding: '15px 30px', 
            fontSize: '1.1rem', 
            width: 'auto', 
            backgroundColor: 'transparent', 
            color: 'var(--primary-blue)', 
            border: '2px solid var(--primary-blue)' 
          }}>
            Officer / Citizen Login
          </button>
        </Link>
      </div>

    </div>
  );
}

export default Home;