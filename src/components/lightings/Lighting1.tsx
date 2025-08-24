"use client"
import { useControls } from "leva";

export default function Lighting() {
  const { 
    ambientIntensity, 
    directionalIntensity, 
    directionalPosition,
    directionalColor 
  } = useControls("Lighting", {
    ambientIntensity: { value: 0.5, min: 0, max: 2, step: 0.1 },
    directionalIntensity: { value: 1, min: 0, max: 3, step: 0.1 },
    directionalPosition: { value: [10, 10, 5], step: 1 },
    directionalColor: "#ffffff",
  });

  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      <directionalLight 
        position={directionalPosition} 
        intensity={directionalIntensity}
        color={directionalColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
    </>
  );
}