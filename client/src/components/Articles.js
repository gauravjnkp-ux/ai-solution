import React from 'react';
import './Articles.css';

const articles = [
  {
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    cat: 'AI Strategy',
    title: 'Why Most AI Projects Fail in Year One — and How to Avoid It',
    desc: 'The uncomfortable truth about enterprise AI adoption and the three decisions that determine long-term success.',
    date: '15 May 2025',
    read: '6 min',
  },
  {
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80',
    cat: 'Employee Experience',
    title: 'The Hidden Cost of Poor Digital Employee Experience',
    desc: 'New research reveals that friction in workplace tools costs the average organisation 23 productive days per employee, per year.',
    date: '2 May 2025',
    read: '5 min',
  },
  {
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80',
    cat: 'Rapid Prototyping',
    title: 'From Whiteboard to Working Product in 72 Hours',
    desc: 'How our engineering team uses AI-assisted development to dramatically compress the gap between idea and execution.',
    date: '20 Apr 2025',
    read: '4 min',
  },
  {
    img: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=600&q=80',
    cat: 'Security',
    title: 'Building AI Systems That Earn Trust: A Security-First Approach',
    desc: 'Security cannot be bolted on after the fact. Here is how we design trustworthy AI from the ground up.',
    date: '8 Apr 2025',
    read: '7 min',
  },
  {
    img: 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=600&q=80',
    cat: 'Global Expansion',
    title: 'Scaling AI Solutions Across 40 Countries: Lessons Learned',
    desc: 'The cultural, regulatory, and technical challenges of deploying AI at global scale — and what we would do differently.',
    date: '25 Mar 2025',
    read: '8 min',
  },
  {
    img: 'https://images.unsplash.com/photo-1543286386-2e659306cd6c?w=600&q=80',
    cat: 'ROI',
    title: 'Measuring the Real ROI of AI Investment',
    desc: 'Beyond vanity metrics — the frameworks we use to honestly measure whether AI is delivering genuine business value.',
    date: '10 Mar 2025',
    read: '5 min',
  },
];

function Articles() {
  return (
    <section id="articles" className="articles-section">
      <div className="section-header">
        <div className="section-label">Insights</div>
        <h2 className="section-title">Articles &amp; Thought Leadership</h2>
        <p className="section-sub">Stay ahead with expert perspectives on AI, digital transformation, and the future of work.</p>
      </div>
      <div className="articles-grid">
        {articles.map((a, i) => (
          <div className="article-card" key={i}>
            <div className="article-img">
              <img src={a.img} alt={a.title} />
            </div>
            <div className="article-body">
              <div className="article-cat">{a.cat}</div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <div className="article-meta">
                <span>📅 {a.date}</span>
                <span>⏱ {a.read} read</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Articles;