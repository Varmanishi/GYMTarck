import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ padding: '20px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'var(--bg-darker)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-light)' }}>
          <span>Hour<span className="text-coral">Key</span></span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div className="nav-links" style={{ display: 'flex', gap: '24px' }}>
            <Link to="/features" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: '500' }}>Features</Link>
            <Link to="/about" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: '500' }}>About</Link>
            <Link to="/services" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: '500' }}>Services</Link>
            <Link to="/contact" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: '500' }}>Contact</Link>
            <Link to="/partner" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: '500' }}>Partner</Link>
          </div>
          {user ? (
            <>
              <Link to="/dashboard" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: '500' }}>Dashboard</Link>
              <button onClick={handleLogout} className="btn" style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'var(--text-light)' }}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '8px 20px' }}>Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
