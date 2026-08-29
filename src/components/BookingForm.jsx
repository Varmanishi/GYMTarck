import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './BookingForm.css';

const BookingForm = () => {
  const [status, setStatus] = useState('idle'); // idle, submitting, success
  const { user } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section className="booking-section" id="book">
      <div className="container">
        <div className="booking-container glass-panel">
          <div className="booking-info">
            <h2 className="section-title">Reserve Your <br/><span className="text-coral">Session</span></h2>
            <p className="text-muted">
              Secure your 1-hour slot at our premium facility. Walk-ins are not accepted to ensure 
              an uncrowded and exclusive environment for all members.
            </p>
            <div className="booking-features">
              <div className="feature-row">
                <CheckCircle size={20} className="text-coral" />
                <span>Guaranteed Equipment Availability</span>
              </div>
              <div className="feature-row">
                <CheckCircle size={20} className="text-coral" />
                <span>Complimentary Towel Service</span>
              </div>
              <div className="feature-row">
                <CheckCircle size={20} className="text-coral" />
                <span>Locker & Shower Access</span>
              </div>
            </div>
          </div>
          
          <div className="booking-form-wrapper">
            <form className="booking-form" onSubmit={handleSubmit}>
              {!user && (
                <div className="input-row">
                  <div className="input-group">
                    <label htmlFor="name">Full Name</label>
                    <input type="text" id="name" className="input-field" placeholder="John Doe" required />
                  </div>
                  <div className="input-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" className="input-field" placeholder="john@example.com" required />
                  </div>
                </div>
              )}
              {user && (
                <div className="input-row">
                  <div className="input-group">
                    <label>Booking As</label>
                    <input type="text" className="input-field" value={`${user.name} (${user.email})`} disabled style={{ opacity: 0.7 }} />
                  </div>
                </div>
              )}
              
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="date">Date</label>
                  <input type="date" id="date" className="input-field" required />
                </div>
                <div className="input-group">
                  <label htmlFor="time">Time Slot</label>
                  <select id="time" className="input-field" required>
                    <option value="" disabled selected>Select a time</option>
                    <option value="06:00">06:00 AM - 07:00 AM</option>
                    <option value="07:00">07:00 AM - 08:00 AM</option>
                    <option value="08:00">08:00 AM - 09:00 AM</option>
                    <option value="17:00">05:00 PM - 06:00 PM</option>
                    <option value="18:00">06:00 PM - 07:00 PM</option>
                    <option value="19:00">07:00 PM - 08:00 PM</option>
                  </select>
                </div>
              </div>
              
              <div className="input-group">
                <label htmlFor="service">Preferred Focus (Optional)</label>
                <select id="service" className="input-field">
                  <option value="general">General Workout</option>
                  <option value="cardio">Cardio & Endurance</option>
                  <option value="strength">Strength Training</option>
                  <option value="hiit">HIIT / Functional</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-btn" 
                disabled={status === 'submitting' || status === 'success'}
              >
                {status === 'submitting' ? 'Confirming...' : status === 'success' ? 'Booked Successfully!' : (
                  <>Book 1-Hour Session <Send size={18} style={{ marginLeft: '8px' }} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
