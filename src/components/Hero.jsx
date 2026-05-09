import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="hero-section" style={{ paddingTop: '20vh', minHeight: '100vh' }}>
      <motion.h1 
        className="hero-title"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        LUXX<br />HATS
      </motion.h1>
      <motion.p 
        className="hero-subtitle"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        Streetwear reinventado. Calidad premium desde Centroamérica para el mundo.
        Siente la experiencia 3D.
      </motion.p>
      
      <motion.button 
        className="btn-primary interactive"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        Comprar Ahora
      </motion.button>
    </div>
  );
};

export default Hero;
