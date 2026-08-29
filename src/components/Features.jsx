import React from 'react';
import { Dumbbell, HeartPulse, Flame, Droplets } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: <Dumbbell size={32} />,
    title: 'Elite Equipment',
    description: 'Access to top-tier, biomechanically advanced machines and free weights.'
  },
  {
    icon: <HeartPulse size={32} />,
    title: 'Cardio Zones',
    description: 'Immersive cardio equipment with built-in entertainment and tracking.'
  },
  {
    icon: <Flame size={32} />,
    title: 'Functional Area',
    description: 'Dedicated space for HIIT, cross-training, and mobility work.'
  },
  {
    icon: <Droplets size={32} />,
    title: 'Luxury Amenities',
    description: 'Premium locker rooms, showers, and recovery zones for post-workout.'
  }
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-header text-center">
          <h2 className="section-title">Why Choose <span className="text-coral">Coral</span></h2>
          <p className="text-muted">Experience fitness at a higher standard with our premium facilities.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card glass-panel">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
