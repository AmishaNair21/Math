// types/three.d.ts
import { extend } from '@react-three/fiber'
import { OrbitControls } from 'three-stdlib'

// Extend the JSX namespace with Three.js elements
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      orbitControls: any
    }
  }
}

// Make sure all three.js objects are available as JSX elements
extend({ OrbitControls })