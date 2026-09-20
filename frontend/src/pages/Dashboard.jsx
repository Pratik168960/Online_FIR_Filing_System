// frontend/src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../api';
import html2pdf from 'html2pdf.js';

function Dashboard() {
  const navigate = useNavigate();
  const [firs, setFirs] = useState([]); 
  const [formData, setFormData] = useState({ title: '', description: '' }); 
  const user = JSON.parse(localStorage.getItem('user'));

  const fetchMyFIRs = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const response = await axios.get(`${API_URL}/api/firs`, config);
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
      await axios.post(`${API_URL}/api/firs`, formData, config);
      setFormData({ title: '', description: '' }); 
      fetchMyFIRs(); 
      alert("FIR Filed Successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Error filing FIR");
    }
  };

  // --- PDF GENERATOR FUNCTION ---
  const downloadPDF = (firId) => {
    const element = document.getElementById(`fir-document-${firId}`);
    const opt = {
      margin:       0.5,
      filename:     `Official_FIR_Report_${firId}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: 'auto', textAlign: 'left', color: '#333' }}>
      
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
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <textarea 
          placeholder="Describe the incident..." 
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required 
          rows="4"
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px', background: 'var(--primary-blue)', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}>
          File Complaint
        </button>
      </form>

      <h3 style={{ color: 'var(--primary-blue)' }}>My Filed FIRs</h3>
      {firs.length === 0 ? <p>You have no filed FIRs.</p> : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {firs.map((fir) => (
            <li key={fir._id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '25px', borderRadius: '8px', backgroundColor: '#f4f7f6' }}>
              
              {/* THIS DIV IS WHAT GETS CONVERTED TO PDF */}
              <div id={`fir-document-${fir._id}`} style={{ padding: '30px', backgroundColor: 'white', borderRadius: '5px', border: '1px solid #ddd', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                
                <div style={{ textAlign: 'center', borderBottom: '2px solid var(--primary-blue)', marginBottom: '20px', paddingBottom: '10px' }}>
                  <h2 style={{ color: 'var(--primary-blue)', margin: 0, fontSize: '24px' }}>🛡️ Official FIR Report</h2>
                  <p style={{ margin: '5px 0 0 0', color: '#555', fontSize: '14px' }}>
                    Status: <span style={{ fontWeight: 'bold', color: fir.status === 'pending' ? 'orange' : fir.status === 'investigating' ? 'blue' : 'green' }}>{fir.status.toUpperCase()}</span>
                  </p>
                </div>
                
                <h3 style={{ margin: '0 0 15px 0', color: '#222' }}>Subject: {fir.title}</h3>
                <p style={{ lineHeight: '1.6' }}><strong>Incident Description:</strong><br/>{fir.description}</p>
                <br/>
                <p><strong>Complainant Details:</strong><br/>Name: {user.name}<br/>Email: {user.email}</p>
                <p><strong>Date Filed:</strong> {new Date(fir.createdAt).toLocaleString()}</p>
                
                <div style={{ marginTop: '30px', paddingTop: '15px', borderTop: '1px dashed #aaa', fontSize: '11px', color: '#777', textAlign: 'center' }}>
                  This is a system-generated document. It does not require a physical signature. <br/>Tracking ID: {fir._id}
                </div>
              </div>

              {/* THE DOWNLOAD BUTTON */}
              <button onClick={() => downloadPDF(fir._id)} style={{ marginTop: '15px', padding: '12px 20px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold', width: '100%' }}>
                📄 Download Official PDF Report
              </button>

            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;