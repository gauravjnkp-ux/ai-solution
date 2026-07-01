import React from 'react';
import './Events.css';

const events = [
  { month: 'Jul', day: '14', title: 'AI in the Workplace — London Summit 2025', desc: 'A full-day conference exploring the future of AI-powered employee experience. Speakers from Google, NHS, and more.', location: '📍 London, UK' },
  { month: 'Jul', day: '22', title: 'Live Webinar: Rapid Prototyping with AI', desc: 'Watch our engineers build a working product live, from brief to demo — in under two hours.', location: '🖥 Online — Free to Attend' },
  { month: 'Aug', day: '5',  title: 'Healthcare AI Roundtable — Sunderland', desc: 'A closed roundtable for NHS and private health sector leaders. Limited to 20 attendees. Request an invitation via the contact form.', location: '📍 Sunderland, UK' },
  { month: 'Sep', day: '10', title: 'TechNorth 2025 — Exhibitor Stand', desc: "Visit AI-Solutions at TechNorth, the North of England's largest tech gathering. Find us at Stand 42.", location: '📍 Manchester, UK' },
];

function Events() {
  return (
    <section id="events" className="events-section">
      <div className="section-header">
        <div className="section-label">Upcoming</div>
        <h2 className="section-title">Events &amp; Webinars</h2>
        <p className="section-sub">Join us in person or online to explore what AI can do for your industry.</p>
      </div>
      <div className="events-list">
        {events.map((e, i) => (
          <div className="event-card" key={i}>
            <div className="event-date">
              <div className="event-month">{e.month}</div>
              <div className="event-day">{e.day}</div>
            </div>
            <div className="event-info">
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
              <span className="event-tag">{e.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Events;
