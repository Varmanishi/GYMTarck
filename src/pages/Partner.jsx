import React from 'react';
import PageHero from '../components/PageHero';

const Partner = () => {
  return (
    <div>
      <PageHero 
        title="Partner With Us" 
        subtitle="Collaborate with HourKey to elevate the fitness industry."
      />
      <div className="container" style={{ padding: '80px 24px', maxWidth: '800px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '24px' }}>Let's Build Together</h2>
        <p className="text-muted" style={{ marginBottom: '40px', fontSize: '1.1rem' }}>
          Are you a personal trainer, fitness influencer, or health brand? We are always looking for synergistic partnerships that provide value to our exclusive member base.
        </p>
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'left' }}>
          <h3 style={{ color: 'var(--primary-coral)', marginBottom: '16px' }}>Opportunities</h3>
          <ul style={{ listStylePosition: 'inside', lineHeight: '2', color: 'var(--text-light)' }}>
            <li>Corporate Memberships</li>
            <li>Trainer Studio Rentals</li>
            <li>Brand Sponsorships & Events</li>
            <li>Health & Nutrition Integration</li>
          </ul>
        </div>
        <div style={{ marginTop: '40px' }}>
          <p style={{ marginBottom: '16px' }}>Interested in learning more?</p>
          <a href="mailto:partner@hourkey.com" className="btn btn-primary">Email Partnerships Team</a>
        </div>
      </div>
    </div>
  );
};

export default Partner;
