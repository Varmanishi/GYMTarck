import React from 'react';
import PageHero from '../components/PageHero';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <div>
      <PageHero 
        title="Contact Us" 
        subtitle="Get in touch with our team for any inquiries or support."
      />
      <div className="container" style={{ padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
          <div>
            <h2 style={{ marginBottom: '24px' }}>Reach Out</h2>
            <p className="text-muted" style={{ marginBottom: '32px' }}>
              Have questions about memberships, bookings, or our facilities? Drop us a line.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Mail className="text-coral" size={24} />
                <span>support@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Phone className="text-coral" size={24} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <MapPin className="text-coral" size={24} />
                <span>123 Fitness Avenue, NY 10001</span>
              </div>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <label>Name</label>
                <input type="text" className="input-field" placeholder="Your Name" />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input type="email" className="input-field" placeholder="you@example.com" />
              </div>
              <div className="input-group">
                <label>Message</label>
                <textarea className="input-field" rows="4" placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
