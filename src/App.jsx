import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          
          <footer style={{ padding: '40px 0', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'var(--bg-dark)' }}>
            <div className="container">
              <h3 style={{ marginBottom: '12px' }}><span className="text-coral">Coral</span>Fitness</h3>
              <p className="text-muted" style={{ marginBottom: '20px' }}>Premium 1-Hour Gym Booking Experience</p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.3)' }}>&copy; {new Date().getFullYear()} Coral Fitness. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
