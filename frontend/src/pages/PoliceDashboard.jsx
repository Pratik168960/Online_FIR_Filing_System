// frontend/src/pages/PoliceDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../api';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// 1. WE IMPORT THE MAP HERE
import CrimeMap from '../components/CrimeMap'; 

function PoliceDashboard() {
  const navigate = useNavigate();
  const [firs, setFirs] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const user = JSON.parse(localStorage.getItem('user'));

  const fetchAllFIRs = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const response = await axios.get(`${API_URL}/api/firs/all`, config);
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
      await axios.put(`${API_URL}/api/firs/${firId}`, { status: newStatus }, config);
      fetchAllFIRs(); 
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    }
  };

  // --- CHART DATA CALCULATION ---
  const pendingCount = firs.filter(f => f.status === 'pending').length;
  const investigatingCount = firs.filter(f => f.status === 'investigating').length;
  const closedCount = firs.filter(f => f.status === 'closed').length;

  const chartData = [
    { name: 'Pending', value: pendingCount, color: 'orange' },
    { name: 'Investigating', value: investigatingCount, color: 'blue' },
    { name: 'Closed', value: closedCount, color: 'green' }
  ];

  // Filter for the list below the chart
  const filteredFirs = filterStatus === 'all' 
    ? firs 
    : firs.filter(fir => fir.status === filterStatus);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', textAlign: 'left' }}>
      
      <h2 style={{ textAlign: 'center', color: 'var(--primary-blue)', marginBottom: '30px' }}>
        👮‍♂️ Police Headquarters: Command Center
      </h2>

      {/* THE ANALYTICS CHART */}
      {firs.length > 0 && (
        <div style={{ height: '300px', width: '100%', marginBottom: '40px', backgroundColor: '#f9f9f9', borderRadius: '10px', padding: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
          <h3 style={{ textAlign: 'center', margin: '0 0 10px 0', color: '#555' }}>System Overview</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* 2. THE INTERACTIVE MAP IS PLACED RIGHT HERE */}
      {firs && firs.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ textAlign: 'center', margin: '0 0 10px 0', color: '#555' }}>Live Crime Map</h3>
          <CrimeMap firs={firs} />
        </div>
      )}

      {/* FILTER DROPDOWN */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ color: 'var(--primary-blue)', margin: 0 }}>Case List</h3>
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
                <button onClick={() => updateStatus(fir._id, 'investigating')} style={{ padding: '8px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
                  Mark as Investigating
                </button>
                <button onClick={() => updateStatus(fir._id, 'closed')} style={{ padding: '8px', background: 'green', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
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