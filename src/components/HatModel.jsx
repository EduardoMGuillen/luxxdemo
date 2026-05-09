import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
import { Center } from '@react-three/drei';
import * as THREE from 'three';

const HatModel = () => {
  const groupRef = useRef();
  
  // Cargar el modelo OBJ
  const obj = useLoader(OBJLoader, '/BaseballCap.obj');

  // Clonar y aplicar material optimizado
  const model = useMemo(() => {
    const cloned = obj.clone();
    cloned.traverse((child) => {
      if (child.isMesh) {
        // Recuperamos el StandardMaterial de alta gama y levantamos el color al atrapar luz
        child.material = new THREE.MeshStandardMaterial({
          color: '#2a2a2a', // Gris asfalto oscuro, rebota excelentemente la luz
          roughness: 0.5,
          metalness: 0.3,
        });
        // Desactivamos el cálculo pesado de sombras por polígono
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });
    return cloned;
  }, [obj]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if(groupRef.current) {
      // Rotación constante sobre su propio eje en posición fija (sin flotar)
      groupRef.current.rotation.y = t * 0.6;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      <Center>
        {/* Escala tentativa 1.2, rotado 180 grados para corregir la espalda. Math.PI = 180° */}
        <primitive object={model} scale={[1.2, 1.2, 1.2]} rotation={[0, Math.PI, 0]} />
      </Center>
    </group>
  );
};

export default HatModel;
