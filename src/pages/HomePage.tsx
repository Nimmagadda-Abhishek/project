import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import Platforms from '../components/Platforms';
import Portfolio from '../components/Portfolio';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Services />
      <Process />
      <Platforms />
      <Portfolio />
    </div>
  );
};

export default HomePage;