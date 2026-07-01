import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div class="nav-inner">
        <Link to="/" className="logo">⚡ AI-Solutions</Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['services','solutions','feedback','articles','gallery','events'].map(id => (
            <li key={id}>
              <button onClick={() => scrollTo(id)} className="nav-link-btn">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            </li>
          ))}
          <li><button onClick={() => scrollTo('testimonials')} className="nav-link-btn">Testimonials</button></li>
          <li><button onClick={() => scrollTo('contact')} className="nav-link-btn">Contact</button></li>
        </ul>

        <button className="nav-cta" onClick={() => scrollTo('contact')}>Get in Touch</button>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;