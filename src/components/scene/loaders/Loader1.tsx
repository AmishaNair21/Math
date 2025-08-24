"use client"
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { useRef } from 'react';

export default function Loader() {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += delta * 2;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <torusGeometry args={[1, 0.1, 8, 16]} />
        <meshBasicMaterial color="white" wireframe />
      </mesh>
      <Text position={[0, -2, 0]} fontSize={0.5} color="white" anchorX="center">
        Loading 3D Scene...
      </Text>
    </group>
  );
}

