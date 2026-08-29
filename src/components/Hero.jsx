import React from 'react';
import { ArrowRight, Activity, Calendar } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <div className="hero-text animate-fade-in">
          <div className="hero-badge delay-100">
            <span className="text-coral"><Activity size={16} /></span>
            <span>Premium Fitness Experience</span>
          </div>
          <h1 className="hero-title delay-200">
            Elevate Your <br />
            <span className="text-coral">Performance</span> Today
          </h1>
          <p className="hero-subtitle delay-300 text-muted">
            Book your exclusive 1-hour session at our state-of-the-art facility. 
            Experience high-end equipment, professional environment, and elite training spaces.
          </p>
          <div className="hero-actions delay-300">
            <a href="#book" className="btn btn-primary">
              Book Your Session <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </a>
            <div className="hero-features">
              <div className="feature-item">
                <Calendar size={18} className="text-coral" />
                <span>Flexible Hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
