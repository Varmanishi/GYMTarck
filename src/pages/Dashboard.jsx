import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BookingForm from '../components/BookingForm';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div style={{ minHeight: '80vh', padding: '40px 0' }}>
      <div className="container">
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            Hello, <span className="text-coral">{user.name}</span>
          </h1>
          <p className="text-muted">Welcome to your personal dashboard.</p>
        </div>

        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Your Upcoming Sessions</h2>
          <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
            <p className="text-muted">You don't have any upcoming sessions booked.</p>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Book a New Session</h2>
          {/* We reuse the BookingForm here, but typically we might pass down user data if needed */}
          <BookingForm />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
