import React from 'react';
import PageHero from '../components/PageHero';

const About = () => {
  return (
    <div>
      <PageHero 
        title="About HourKey" 
        subtitle="Learn about our mission to redefine premium fitness experiences."
      />
      <div className="container" style={{ padding: '80px 24px', maxWidth: '800px', fontSize: '1.1rem' }}>
        <h2 style={{ marginBottom: '24px', color: 'var(--primary-coral)' }}>The Premium Standard</h2>
        <p style={{ marginBottom: '24px' }}>
          HourKey was founded on the belief that a fitness journey should be an exclusive, uninterrupted experience. We created a space where you can focus entirely on your performance, surrounded by state-of-the-art equipment and a professional environment.
        </p>
        <p style={{ marginBottom: '24px' }}>
          By operating on a strict 1-hour booking model, we eliminate overcrowding and ensure that every member has guaranteed access to the tools they need to succeed. 
        </p>
        <div className="glass-panel" style={{ padding: '40px', marginTop: '40px', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '16px' }}>Our Mission</h3>
          <p className="text-muted">
            To empower individuals to achieve their peak physical potential in an environment that values time, exclusivity, and quality.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
