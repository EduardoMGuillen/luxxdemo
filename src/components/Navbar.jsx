import React from 'react';
import SpinningLogo from './SpinningLogo';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff3366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ig-icon">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Navbar = () => {
  return (
    <nav className="glass-nav">
      <div className="luxx-logo" style={{ display: 'flex', alignItems: 'center' }}>
        <SpinningLogo />
        LUXX HATS
      </div>
      <ul className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <li>Colección</li>
        <li>Beneficios</li>
        <li>Envíos USA/HN</li>
        <li>
          <a href="https://www.instagram.com/_luxxhats/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center' }}>
            <InstagramIcon />
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
