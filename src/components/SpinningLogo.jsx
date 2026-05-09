import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const LogoMesh = () => {
  const meshRef = useRef();
  const logoTexture = useTexture('/logolux.png');

  // Spinning animation
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.03; // Velocidad de giro
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      {/* Usamos BasicMaterial para que el logo brille por la luz automáticamente y se dibuje por ambos lados */}
      <meshBasicMaterial 
        map={logoTexture} 
        transparent={true} 
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide} 
      />
    </mesh>
  );
};

const SpinningLogo = () => {
  return (
    <div style={{ width: '90px', height: '90px', marginRight: '20px', marginLeft: '-10px' }}>
      <Canvas camera={{ position: [0, 0, 2.5] }} style={{ pointerEvents: 'none' }}>
        <React.Suspense fallback={null}>
          <LogoMesh />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default SpinningLogo;
