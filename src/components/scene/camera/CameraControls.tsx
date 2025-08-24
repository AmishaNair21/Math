"use client"
import { OrbitControls } from "@react-three/drei";
import { useControls } from "leva";

export default function CameraControls() {
  const { 
    enableDamping,
    dampingFactor,
    enablePan,
    enableZoom,
    enableRotate,
    minDistance,
    maxDistance 
  } = useControls("Camera Controls", {
    enableDamping: true,
    dampingFactor: { value: 0.05, min: 0.01, max: 0.2, step: 0.01 },
    enablePan: true,
    enableZoom: true,
    enableRotate: true,
    minDistance: { value: 1, min: 0.1, max: 5, step: 0.1 },
    maxDistance: { value: 50, min: 10, max: 100, step: 5 },
  });

  return (
    <OrbitControls 
      enablePan={enablePan}
      enableZoom={enableZoom}
      enableRotate={enableRotate}
      dampingFactor={dampingFactor}
      enableDamping={enableDamping}
      maxPolarAngle={Math.PI}
      minDistance={minDistance}
      maxDistance={maxDistance}
    />
  );
}