import React from 'react';
import PageHero from '../components/PageHero';

const Services = () => {
  const servicesList = [
    { title: "General Workout", desc: "Access to our full range of premium free weights and machines." },
    { title: "Cardio & Endurance", desc: "State-of-the-art treadmills, ellipticals, and rowing machines." },
    { title: "Strength Training", desc: "Heavy-duty power racks and specialized lifting platforms." },
    { title: "HIIT & Functional", desc: "Open turf areas with kettlebells, battle ropes, and sleds." }
  ];

  return (
    <div>
      <PageHero 
        title="Our Services" 
        subtitle="Everything you need for a complete, specialized workout."
      />
      <div className="container" style={{ padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {servicesList.map((srv, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '32px' }}>
              <h3 style={{ color: 'var(--primary-coral)', marginBottom: '16px' }}>{srv.title}</h3>
              <p className="text-muted">{srv.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
