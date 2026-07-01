import React from 'react';
import './Services.css';

const services = [
  { icon: '🤖', title: 'AI Virtual Assistant', desc: 'Deploy intelligent conversational agents that handle inquiries, support teams, and learn from every interaction — 24/7.' },
  { icon: '⚡', title: 'Rapid Prototyping', desc: 'From concept to working prototype in days. Our agile approach compresses timelines without cutting corners on quality.' },
  { icon: '📊', title: 'Digital Experience Analytics', desc: 'Understand how employees interact with your digital tools and where friction is costing you productivity and morale.' },
  { icon: '🔗', title: 'System Integration', desc: 'Connect your existing stack — HR platforms, CRM, ERP — into one coherent digital experience with minimal disruption.' },
  { icon: '🛡️', title: 'Secure Cloud Deployment', desc: 'Scalable, secure cloud infrastructure with enterprise-grade compliance, monitoring, and disaster recovery baked in.' },
  { icon: '🎯', title: 'Custom AI Development', desc: "Bespoke machine learning models tailored to your industry's specific data, language, and operational requirements." },
];

function Services() {
  return (
    <section id="services" className="services-section">
      <div className="section-header">
        <div className="section-label">What We Offer</div>
        <h2 className="section-title">Software Solutions Built for Scale</h2>
        <p className="section-sub">From AI assistants to rapid prototyping, we deliver digital solutions that genuinely improve how people work.</p>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <div className="service-card" key={i}>
            <div className="service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
