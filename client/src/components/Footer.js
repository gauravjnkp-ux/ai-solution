import React from 'react';
import './Footer.css';

function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="logo">⚡ AI-Solutions</div>
          <p>Innovating, promoting, and delivering the future of the digital employee experience — for organisations that refuse to stand still.</p>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><button onClick={() => scrollTo('services')}>Services</button></li>
            <li><button onClick={() => scrollTo('solutions')}>Solutions</button></li>
            <li><button onClick={() => scrollTo('articles')}>Articles</button></li>
            <li><button onClick={() => scrollTo('events')}>Events</button></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><button onClick={() => scrollTo('contact')}>Contact Us</button></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Use</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li><a href="#">LinkedIn</a></li>
            <li><a href="#">Twitter / X</a></li>
            <li><a href="#">GitHub</a></li>
            <li><a href="#">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 AI-Solutions Ltd. Sunderland, UK. All rights reserved.</p>
        <p className="footer-credit">Developed for CET333 — Gaurav Kumar Sah</p>
      </div>
    </footer>
  );
}

export default Footer;
