// frontend/src/pages/PoliceDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PoliceDashboard() {
  const navigate = useNavigate();
  const [firs, setFirs] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all'); // <-- NEW FILTER STATE
  const user = JSON.parse(localStorage.getItem('user'));

  const fetchAllFIRs = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const response = await axios.get('http://localhost:5000/api/firs/all', config);
      setFirs(response.data); 
    } catch (error) {
      console.error("Failed to fetch FIRs", error);
    }
  };

  useEffect(() => {
    if (!user || (user.role !== 'police' && user.role !== 'admin')) {
      alert("Access Denied: Police Personnel Only");
      navigate('/dashboard'); 
      return;
    }
    fetchAllFIRs(); 
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const updateStatus = async (firId, newStatus) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`http://localhost:5000/api/firs/${firId}`, { status: newStatus }, config);
      fetchAllFIRs(); 
      alert(`Status updated to ${newStatus.toUpperCase()}`);
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    }
  };

  // <-- THIS IS WHERE THE MAGIC HAPPENS: Filter the FIRs before displaying them -->
  const filteredFirs = filterStatus === 'all' 
    ? firs 
    : firs.filter(fir => fir.status === filterStatus);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', textAlign: 'left' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: 'var(--primary-blue)', margin: 0 }}>
          👮‍♂️ Active Cases
        </h2>
        
        {/* THE FILTER DROPDOWN */}
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ width: '200px', padding: '10px', border: '2px solid var(--primary-blue)', borderRadius: '5px' }}
        >
          <option value="all">Show All Cases</option>
          <option value="pending">🟡 Pending</option>
          <option value="investigating">🔵 Investigating</option>
          <option value="closed">🟢 Closed</option>
        </select>
      </div>
      
      <hr />

      {filteredFirs.length === 0 ? <p>No FIRs match this filter.</p> : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {filteredFirs.map((fir) => (
            <li key={fir._id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px', backgroundColor: '#fff', color: '#333' }}>
              <h3 style={{ margin: '0 0 10px 0', color: 'var(--primary-blue)' }}>{fir.title}</h3>
              <p><strong>Filed By:</strong> {fir.user?.name} ({fir.user?.email})</p>
              <p><strong>Description:</strong> {fir.description}</p>
              <p><strong>Current Status:</strong> <span style={{ color: fir.status === 'pending' ? 'orange' : fir.status === 'investigating' ? 'blue' : 'green', fontWeight: 'bold' }}>{fir.status.toUpperCase()}</span></p>
              
              <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <button onClick={() => updateStatus(fir._id, 'investigating')} style={{ padding: '8px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>
                  Mark as Investigating
                </button>
                <button onClick={() => updateStatus(fir._id, 'closed')} style={{ padding: '8px', background: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
                  Close Case
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PoliceDashboard;