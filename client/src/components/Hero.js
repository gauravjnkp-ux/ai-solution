import React from 'react';
import './Hero.css';

function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <div className="hero-badge">🚀 Powered by Artificial Intelligence</div>
        <h1>
          Innovate, Promote &amp;<br />
          <span className="gradient-text">Deliver the Future</span><br />
          of Digital Work
        </h1>
        <p>
          AI-Solutions helps industries rapidly address digital employee experience challenges —
          through AI-powered virtual assistants and affordable prototyping solutions built for the real world.
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => scrollTo('services')}>Explore Services</button>
          <button className="btn-outline" onClick={() => scrollTo('contact')}>Request a Demo</button>
        </div>
        <div className="hero-stats">
          <div className="stat-item"><div className="stat-num">150+</div><div className="stat-label">Industry Clients</div></div>
          <div className="stat-item"><div className="stat-num">98%</div><div className="stat-label">Satisfaction Rate</div></div>
          <div className="stat-item"><div className="stat-num">40+</div><div className="stat-label">Countries Served</div></div>
          <div className="stat-item"><div className="stat-num">5x</div><div className="stat-label">Faster Deployment</div></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
