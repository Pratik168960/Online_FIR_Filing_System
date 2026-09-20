// frontend/src/pages/Register.jsx
import { useState } from 'react';
import axios from 'axios';
import API_URL from '../api';

function Register() {
  // 1. Create a "state" to hold the data the user types into the form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'citizen' // Default role
  });

  // Destructure for easier typing below
  const { name, email, password, role } = formData;

  // 2. This function updates the state every time the user types a keystroke
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // 3. This function runs when the user clicks "Submit"
  const onSubmit = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing
    
    try {
      // Here is where React talks to your Node.js backend!
      const response = await axios.post(`${API_URL}/api/auth/register`, formData);
      
      // If successful, show an alert with the message from our backend
      alert(response.data.message); 
      console.log("Token received:", response.data);
    } catch (error) {
      // If the backend sends an error (like "User already exists"), show it
      alert(error.response?.data?.message || "An error occurred");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h2>Register an Account</h2>
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input 
          type="text" 
          name="name" 
          value={name} 
          onChange={onChange} 
          placeholder="Full Name" 
          required 
        />
        
        <input 
          type="email" 
          name="email" 
          value={email} 
          onChange={onChange} 
          placeholder="Email Address" 
          required 
        />
        
        <input 
          type="password" 
          name="password" 
          value={password} 
          onChange={onChange} 
          placeholder="Password" 
          required 
        />
        
        <select name="role" value={role} onChange={onChange}>
          <option value="citizen">Citizen</option>
          <option value="police">Police Officer</option>
        </select>
        
        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;