import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Zap } from 'lucide-react';

const Features = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="features-section interactive" style={{ padding: '8rem 0', background: 'transparent', zIndex: 10, position: 'relative' }}>
      <motion.div 
        className="features-container" 
        variants={containerVariants} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-100px" }}
        style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}
      >
        <motion.div variants={itemVariants} className="feature-card glass">
          <Zap size={40} color="#ff3366" style={{ marginBottom: '1.5rem' }} />
          <h3>Estilo Auténtico</h3>
          <p>Gorras de diseño exclusivo para destacar en las calles con un vibe urbano de alta gama y sin compromisos.</p>
        </motion.div>
        
        <motion.div variants={itemVariants} className="feature-card glass">
          <Truck size={40} color="#ff3366" style={{ marginBottom: '1.5rem' }} />
          <h3>Envíos Internacionales</h3>
          <p>Operamos directamente en Honduras natal y en todo Estados Unidos con logística rápida y 100% segura.</p>
        </motion.div>

        <motion.div variants={itemVariants} className="feature-card glass">
          <ShieldCheck size={40} color="#ff3366" style={{ marginBottom: '1.5rem' }} />
          <h3>Materiales Premium</h3>
          <p>Cada pieza está fabricada cuidando al máximo la calidad de sus tejidos y bordados.</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Features;
