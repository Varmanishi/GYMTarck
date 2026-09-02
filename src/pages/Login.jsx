import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';
import gymPremium from '../assets/gym-premium.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(email, password)) {
      navigate('/dashboard');
    }
  };

  return (
    <div style={{ minHeight: '85vh', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center' }}>
      <div style={{ padding: '40px', display: 'flex', justifyContent: 'center' }}>
        <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '40px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Welcome <span className="text-coral">Back</span></h2>
            <p className="text-muted">Sign in to manage your bookings</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                className="input-field" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="input-group" style={{ marginBottom: '32px' }}>
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                className="input-field" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
              Sign In <LogIn size={18} style={{ marginLeft: '8px' }} />
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <p className="text-muted">
              Don't have an account? <Link to="/signup" className="text-coral" style={{ textDecoration: 'none', fontWeight: '500' }}>Sign up</Link>
            </p>
          </div>
        </div>
      </div>
      <div className="login-image-wrapper">
        <img src={gymPremium} alt="Gym" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px', border: '1px solid var(--glass-border)' }} />
      </div>
    </div>
  );
};

export default Login;
