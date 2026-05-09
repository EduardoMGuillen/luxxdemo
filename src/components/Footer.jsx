import React from 'react';

const Footer = () => {
  return (
    <footer className="footer interactive glass" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px 24px 0 0' }}>
      <div className="luxx-logo" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#fff' }}>LUXX HATS</div>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem', lineHeight: '1.6' }}>
        &copy; {new Date().getFullYear()} Luxx Hats. Todos los derechos reservados. <br/>
        Streetwear premium desde Honduras para todo USA.
      </p>
    </footer>
  );
};

export default Footer;
