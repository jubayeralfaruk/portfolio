import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import SkillsChart from './components/skills/SkillsChart';

const RootLayouts = () => {
    return (
        <div className="font-sans bg-custom-dark text-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12 py-8" id="portfolio-container">
        <Header />
        <main className="mt-16 md:mt-24">
          <Hero />
        </main>
      </div>

      <section className="flex items-center justify-center">
        <main className="w-full mx-auto max-w-6xl">
          <div className="p-12 md:p-20 shadow-lg">
            <About />
          </div>
        </main>
      </section>
      <section className="flex items-center justify-center">
        <main className="w-full mx-auto max-w-6xl">
          <div className="p-12 md:p-20 shadow-lg">
            <SkillsChart />
          </div>
        </main>
      </section>
    </div>
    
    );
};

export default RootLayouts;