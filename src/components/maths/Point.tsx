import { MeshProps } from '@react-three/fiber';

interface PointProps extends MeshProps {
  position: [number, number, number];
  label?: string; // optional for numbers
}

export default function Point({ position, label, ...props }: PointProps) {
  return (
    <mesh
      position={position}
      {...props}
      onClick={() => alert(`x=${position[0]}, y=${position[1]}`)}
    >
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshStandardMaterial color="#20c997" />
      {/* Optional: Render text label -- needs Drei's <Text> */}
      {label && (
        <Text position={[0, 0.25, 0]} fontSize={0.2} color="black">{label}</Text>
      )}
    </mesh>
  )
}
