// frontend/src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const navigate = useNavigate();
  const [firs, setFirs] = useState([]); 
  const [formData, setFormData] = useState({ title: '', description: '' }); 
  const user = JSON.parse(localStorage.getItem('user'));

  const fetchMyFIRs = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const response = await axios.get('http://localhost:5000/api/firs', config);
      setFirs(response.data); 
    } catch (error) {
      console.error("Failed to fetch FIRs", error);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login'); 
      return;
    }
    fetchMyFIRs(); 
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://localhost:5000/api/firs', formData, config);
      setFormData({ title: '', description: '' }); 
      fetchMyFIRs(); 
      alert("FIR Filed Successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Error filing FIR");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto', textAlign: 'left', color: '#333' }}>
      
      {/* THE NEW, CLEAN HEADER */}
      <h2 style={{ textAlign: 'center', color: 'var(--primary-blue)' }}>
        File a New FIR
      </h2>
      <hr />

      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '40px' }}>
        <input 
          type="text" 
          placeholder="Crime Title (e.g., Stolen Bicycle)" 
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required 
        />
        <textarea 
          placeholder="Describe the incident..." 
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required 
          rows="4"
        />
        <button type="submit" style={{ padding: '10px', background: 'var(--primary-blue)', color: 'white', border: 'none', cursor: 'pointer' }}>File Complaint</button>
      </form>

      <h3 style={{ color: 'var(--primary-blue)' }}>My Filed FIRs</h3>
      {firs.length === 0 ? <p>You have no filed FIRs.</p> : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {firs.map((fir) => (
            <li key={fir._id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '5px', backgroundColor: '#fff' }}>
              <strong style={{ fontSize: '18px', color: 'var(--primary-blue)' }}>{fir.title}</strong> 
              <br />
              Status: <span style={{ color: fir.status === 'pending' ? 'orange' : fir.status === 'investigating' ? 'blue' : 'green', fontWeight: 'bold' }}>{fir.status.toUpperCase()}</span>
              <p style={{ marginTop: '10px' }}>{fir.description}</p>
              <small style={{ color: '#666' }}>Filed on: {new Date(fir.createdAt).toLocaleDateString()}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;