import React, { useState } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'James Mitchell',
    role: 'CTO',
    company: 'FinServe UK',
    initials: 'JM',
    rating: 5,
    text: 'AI-Solutions transformed our customer support overnight. The virtual assistant handles 80% of queries without any human input — our team now focuses on what actually matters.',
    industry: 'Finance',
  },
  {
    name: 'Samantha Reid',
    role: 'Head of Digital',
    company: 'Meridian Health',
    initials: 'SR',
    rating: 5,
    text: 'The rapid prototyping service was exceptional. We had a working product in 3 weeks — something our internal team had been trying to build for 6 months.',
    industry: 'Healthcare',
  },
  {
    name: 'Takeshi Kondo',
    role: 'Operations Director',
    company: 'NovaTech Industries',
    initials: 'TK',
    rating: 4,
    text: 'Incredibly responsive team. They understood our manufacturing environment from day one and delivered a solution that genuinely fits how our engineers work on the floor.',
    industry: 'Manufacturing',
  },
  {
    name: 'Amara Patel',
    role: 'CEO',
    company: 'Greenfield Logistics',
    initials: 'AP',
    rating: 5,
    text: 'We were sceptical about AI. AI-Solutions changed our minds completely. The implementation was smooth, the results were immediate, and the ongoing support is second to none.',
    industry: 'Logistics',
  },
  {
    name: 'Laura Wright',
    role: 'Data Lead',
    company: 'EduForward',
    initials: 'LW',
    rating: 5,
    text: 'The analytics dashboard gave us visibility we never had before. Decision-making across our board has measurably improved since we deployed the platform.',
    industry: 'Education',
  },
  {
    name: 'Oliver Barnes',
    role: 'IT Manager',
    company: 'RetailCore',
    initials: 'OB',
    rating: 4,
    text: 'Solid team, great technology. What impressed us most was how well they translated complex AI concepts into something our non-technical stakeholders could understand and trust.',
    industry: 'Retail',
  },
];

function Stars({ count }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= count ? 'star filled' : 'star'}>★</span>
      ))}
    </div>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive(a => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive(a => (a === testimonials.length - 1 ? 0 : a + 1));

  const t = testimonials[active];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="section-header">
        <div className="section-label">Testimonials</div>
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-sub">Real feedback from the organisations we have partnered with across six industries.</p>
      </div>

      <div className="testimonial-wrap">

        {/* Stats row */}
        <div className="testimonial-stats">
          <div className="t-stat"><span className="t-stat-num">150+</span><span className="t-stat-label">Happy Clients</span></div>
          <div className="t-stat"><span className="t-stat-num">98%</span><span className="t-stat-label">Satisfaction Rate</span></div>
          <div className="t-stat"><span className="t-stat-num">6</span><span className="t-stat-label">Industries Served</span></div>
          <div className="t-stat"><span className="t-stat-num">4.8★</span><span className="t-stat-label">Average Rating</span></div>
        </div>

        {/* Featured testimonial card */}
        <div className="testimonial-card">
          <div className="quote-mark">"</div>
          <p className="testimonial-text">{t.text}</p>
          <Stars count={t.rating} />
          <div className="testimonial-author">
            <div className="t-avatar">{t.initials}</div>
            <div className="t-author-info">
              <div className="t-name">{t.name}</div>
              <div className="t-role">{t.role} — {t.company}</div>
              <span className="t-industry-tag">{t.industry}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="t-nav">
            <button className="t-nav-btn" onClick={prev} aria-label="Previous">‹</button>
            <div className="t-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className="t-nav-btn" onClick={next} aria-label="Next">›</button>
          </div>
        </div>

        {/* All testimonials grid below */}
        <div className="testimonial-grid">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className={`t-mini-card ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              <Stars count={item.rating} />
              <p className="t-mini-text">"{item.text.slice(0, 90)}..."</p>
              <div className="t-mini-author">
                <div className="t-mini-avatar">{item.initials}</div>
                <div>
                  <div className="t-mini-name">{item.name}</div>
                  <div className="t-mini-role">{item.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;