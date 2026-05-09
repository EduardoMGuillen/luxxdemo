import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Center } from '@react-three/drei';
import * as THREE from 'three';

const HatModel = () => {
  const groupRef = useRef();
  
  // Archivo GLB súper comprimido por Draco
  const { scene } = useGLTF('/BaseballCap.glb');

  // Clonar y aplicar material premium
  const model = useMemo(() => {
    const cloned = scene.clone();
    cloned.traverse((child) => {
      if (child.isMesh) {
        // Recuperamos el StandardMaterial de alta gama y levantamos el color
        child.material = new THREE.MeshStandardMaterial({
          color: '#2a2a2a', // Gris asfalto oscuro, rebota excelentemente la luz
          roughness: 0.5,
          metalness: 0.3,
        });
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });
    return cloned;
  }, [scene]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if(groupRef.current) {
      // Rotación constante sobre su propio eje en posición fija
      groupRef.current.rotation.y = t * 0.6;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      <Center>
        <primitive object={model} scale={[1.2, 1.2, 1.2]} />
      </Center>
    </group>
  );
};

// Predescargar el entorno ultra ligero
useGLTF.preload('/BaseballCap.glb');

export default HatModel;
