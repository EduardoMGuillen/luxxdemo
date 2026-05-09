import React from 'react';
import { useProgress } from '@react-three/drei';

const CustomLoader = () => {
  const { active, progress } = useProgress();

  if (!active) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: '#02040b', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center', zIndex: 9999,
      fontFamily: 'Outfit, sans-serif', color: 'white'
    }}>
      {/* Al usar CSS puro eliminamos el choque de dos motores WebGL al mismo tiempo */}
      <div style={{ width: '120px', height: '120px', marginBottom: '2rem', animation: 'spinLuxx 3s linear infinite' }}>
        <img src="/logolux.png" alt="Luxx Hats" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>

      <div style={{ width: '250px', height: '2px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${progress}%`, background: '#ff3366', transition: 'width 0.2s ease' }} />
      </div>

      <p style={{ marginTop: '1.5rem', fontWeight: 600, letterSpacing: '3px', color: 'rgba(255,255,255,0.7)' }}>
        {progress.toFixed(0)}%
      </p>

      <style>
        {`
          @keyframes spinLuxx {
            0% { transform: rotateY(0deg); }
            100% { transform: rotateY(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default CustomLoader;
