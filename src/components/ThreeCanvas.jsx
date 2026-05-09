import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Center, Stars, Cloud } from '@react-three/drei';
import HatModel from './HatModel';

const ThreeCanvas = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // En PC la gorra va a la derecha (1.5). En móvil va al centro (0) y ajustada verticalmente.
  const hatPosition = isMobile ? [0, 0.2, 0] : [1.5, 0, 0];
  const cameraFov = isMobile ? 55 : 45; // Ampliamos el campo visual en móvil para que encaje bien

  return (
    <Canvas
      camera={{ position: [0, 1, 4.5], fov: cameraFov }}
      style={{ width: '100%', height: '100%', touchAction: isMobile ? 'auto' : 'none' }}
    >
      <color attach="background" args={['#02040b']} />
      <fog attach="fog" args={['#02040b', 5, 30]} />

      {/* Luces globales del entorno y estudio */}
      <ambientLight intensity={1.2} color="#ffffff" />
      <directionalLight position={[5, 10, 2]} intensity={2.5} castShadow color="#ffffff" />
      <directionalLight position={[-5, 5, -5]} intensity={1.5} color="#ff3366" />
      
      {/* La Luna */}
      <mesh position={[-8, 6, -15]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#c0ddff" />
        <pointLight intensity={1} color="#c0ddff" distance={30} />
      </mesh>

      {/* Estrellas sutiles que parpadean */}
      <Stars radius={50} depth={30} count={1500} factor={3} saturation={0} fade speed={1.5} />

      {/* Nubes sutiles con tono azul dominante */}
      <Suspense fallback={null}>
        {!isMobile && <Cloud position={[-8, -2, -10]} opacity={0.15} speed={0.4} color="#114488" scale={2} />}
        <Cloud position={[8, 3, -15]} opacity={0.15} speed={0.4} color="#223366" scale={2} />
      </Suspense>

      <group position={hatPosition}>
        <Suspense fallback={null}>
          <HatModel />
        </Suspense>
        {/* Shadow plane below the model */}
        <ContactShadows position={[0, -1.2, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#000000" />
      </group>
      
      <Environment preset="city" />
      {!isMobile && (
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          autoRotateSpeed={1.0}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      )}
    </Canvas>
  );
};

export default ThreeCanvas;
