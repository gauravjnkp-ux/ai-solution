import React from 'react';
import './Gallery.css';

const items = [
  { img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', label: 'London Summit Keynote' },
  { img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80', label: 'Client Partnership Signing' },
  { img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80', label: 'Live Demo Day' },
  { img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80', label: 'Global Team Meetup' },
  { img: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=600&q=80', label: 'Tech Awards 2024' },
  { img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80', label: 'Product Launch Event' },
  { img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80', label: 'Mobile AI Showcase' },
  { img: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80', label: 'Innovation Sprint' },
];

function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="section-header">
        <div className="section-label">Gallery</div>
        <h2 className="section-title">Events &amp; Promotional Highlights</h2>
        <p className="section-sub">A snapshot of our events, demos, and community engagements around the world.</p>
      </div>
      <div className="gallery-grid">
        {items.map((item, i) => (
          <div className="gallery-item" key={i}>
            <img src={item.img} alt={item.label} />
            <div className="gallery-overlay">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;