import React from 'react';
import PageHero from '../components/PageHero';
import Features from '../components/Features';

const FeaturesPage = () => {
  return (
    <div>
      <PageHero 
        title="Our Features" 
        subtitle="Discover the world-class amenities and exclusive perks available to our members."
      />
      <div style={{ padding: '60px 0' }}>
        <Features />
      </div>
    </div>
  );
};

export default FeaturesPage;
