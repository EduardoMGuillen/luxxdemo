import React from 'react';
import { motion } from 'framer-motion';

const Collection = () => {
  const images = ['/foto1.png', '/foto2.png', '/foto3.png'];

  return (
    <section className="collection-section interactive" style={{ padding: '8rem 0', background: 'transparent', textAlign: 'center', zIndex: 10, position: 'relative' }}>
      <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '4rem', textTransform: 'uppercase', letterSpacing: '4px', textShadow: '0 5px 15px rgba(0,0,0,0.5)' }}>
        LA NUEVA COLECCIÓN
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        {images.map((src, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            style={{ 
              overflow: 'hidden', 
              borderRadius: '16px', 
              border: '1px solid var(--glass-border)',
              background: 'var(--glass-bg)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              cursor: 'pointer'
            }}
          >
            <motion.img 
              src={src} 
              alt={`Colección Luxx ${i + 1}`} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Collection;
