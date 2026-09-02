import React from 'react';
import gymPremium from '../assets/gym-premium.png';

const PageHero = ({ title, subtitle, image }) => {
  const bgImage = image || gymPremium;
  
  return (
    <div style={{
      position: 'relative',
      height: '40vh',
      minHeight: '300px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.3)'
      }}></div>
      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '16px' }}>{title}</h1>
        {subtitle && <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>{subtitle}</p>}
      </div>
    </div>
  );
};

export default PageHero;
