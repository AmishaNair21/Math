"use client"
import { Canvas } from "@react-three/fiber";
import { Leva } from "leva";
import Scene from "../components/scene/Scene";


const PlaneGeometry = () => {
  return (
    <div className="w-screen h-screen relative">
    {/* Leva Controls Panel - positioned top right */}
    <Leva 
      collapsed={false}
      oneLineLabels={true}
      fill={false}
      flat={true}
      theme={{
        sizes: { titleBarHeight: '28px' },
        fontSizes: { root: '10px' },
      }}
      titleBar={{ 
        position: { x: 10, y: 10 },
        drag: true,
        title: '3D Controls'
      }}
    />
    
    <Canvas
      camera={{ 
        position: [3, 3, 3], 
        fov: 75,
        near: 0.1,
        far: 1000
      }}
      style={{ background: '#1a1a1a' }}
      gl={{ 
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      }}
      shadows
    >
      {/* <Suspense fallback={<Loader />}> */}
        <Scene />
      {/* </Suspense> */}
    </Canvas>
  </div>
  )
}

export default PlaneGeometry