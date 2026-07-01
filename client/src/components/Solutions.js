import React from 'react';
import './Solutions.css';

const solutions = [
  {
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80',
    tag: 'Healthcare',
    title: 'AI Triage Assistant for NHS Trust',
    desc: 'Reduced patient wait time by 34% through intelligent symptom routing and automated appointment scheduling.',
  },
  {
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80',
    tag: 'Finance',
    title: 'Compliance Monitoring Platform',
    desc: 'Automated regulatory checks across 12 jurisdictions, saving 1,200 analyst hours per quarter for a regional bank.',
  },
  {
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
    tag: 'Manufacturing',
    title: 'Predictive Maintenance Dashboard',
    desc: 'Cut unplanned downtime by 61% using real-time sensor data and ML-powered failure prediction models.',
  },
  {
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80',
    tag: 'Education',
    title: 'Student Support Chatbot',
    desc: 'Handled 85% of student IT support queries autonomously, freeing staff to focus on complex issues.',
  },
  {
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
    tag: 'Logistics',
    title: 'Route Optimisation Engine',
    desc: 'Reduced delivery costs by 22% through dynamic route planning integrated with live traffic and weather data.',
  },
  {
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    tag: 'Retail',
    title: 'Personalisation Engine',
    desc: 'Increased average order value by 28% through AI-driven product recommendations and dynamic pricing.',
  },
];

function Solutions() {
  return (
    <section id="solutions" className="solutions-section">
      <div className="section-header">
        <div className="section-label">Case Studies</div>
        <h2 className="section-title">Industry Solutions We've Delivered</h2>
        <p className="section-sub">Real results across healthcare, finance, manufacturing, and beyond.</p>
      </div>
      <div className="solutions-grid">
        {solutions.map((s, i) => (
          <div className="solution-card" key={i}>
            <div className="solution-img">
              <img src={s.img} alt={s.title} />
            </div>
            <div className="solution-body">
              <span className="solution-tag">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Solutions;