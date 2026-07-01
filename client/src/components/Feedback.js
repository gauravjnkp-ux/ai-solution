import React from 'react';
import './Feedback.css';

const reviews = [
  { stars: 5, text: 'AI-Solutions transformed our customer support overnight. The virtual assistant handles 80% of queries without any human input — our team now focuses on what actually matters.', name: 'James Mitchell', role: 'CTO, FinServe UK', initials: 'JM' },
  { stars: 5, text: 'The rapid prototyping service was exceptional. We had a working product in 3 weeks — something our internal team had been trying to build for 6 months.', name: 'Samantha Reid', role: 'Head of Digital, Meridian Health', initials: 'SR' },
  { stars: 4, text: 'Incredibly responsive team. They understood our manufacturing environment from day one and delivered a solution that genuinely fits how our engineers work on the floor.', name: 'Takeshi Kondo', role: 'Operations Director, NovaTech Industries', initials: 'TK' },
  { stars: 5, text: 'We were sceptical about AI. AI-Solutions changed our minds completely. The implementation was smooth, the results were immediate, and the ongoing support is second to none.', name: 'Amara Patel', role: 'CEO, Greenfield Logistics', initials: 'AP' },
  { stars: 5, text: 'The analytics dashboard gave us visibility we never had before. Decision-making across our board has measurably improved since we deployed AI-Solutions\' platform.', name: 'Laura Wright', role: 'Data Lead, EduForward', initials: 'LW' },
  { stars: 4, text: 'Solid team, great technology. What impressed us most was how well they translated complex AI concepts into something our non-technical stakeholders could understand and trust.', name: 'Oliver Barnes', role: 'IT Manager, RetailCore', initials: 'OB' },
];

function Feedback() {
  return (
    <section id="feedback" className="feedback-section">
      <div className="section-header">
        <div className="section-label">Client Reviews</div>
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-sub">Honest feedback from the teams and organisations we've worked with.</p>
      </div>
      <div className="feedback-grid">
        {reviews.map((r, i) => (
          <div className="feedback-card" key={i}>
            <div className="stars">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
            <p className="feedback-text">"{r.text}"</p>
            <div className="feedback-author">
              <div className="avatar">{r.initials}</div>
              <div>
                <div className="author-name">{r.name}</div>
                <div className="author-role">{r.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Feedback;
