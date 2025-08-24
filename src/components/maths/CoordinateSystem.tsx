import { Text } from '@react-three/drei';

interface CoordinateLabelsProps {
  range?: number; // How far the numbers go (default: 5)
  fontSize?: number;
  color?: string;
}

export default function CoordinateLabels({ 
  range = 5, 
  fontSize = 0.25, 
  color = "#666666" 
}: CoordinateLabelsProps) {
  
  const labels = [];
  
  // X-axis numbers
  for (let x = -range; x <= range; x++) {
    if (x !== 0) {
      labels.push(
        <Text
          key={`x-${x}`}
          position={[x, -0.3, 0]}
          fontSize={fontSize}
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          {x}
        </Text>
      );
    }
  }
  
  // Y-axis numbers
  for (let y = -range; y <= range; y++) {
    if (y !== 0) {
      labels.push(
        <Text
          key={`y-${y}`}
          position={[-0.3, y, 0]}
          fontSize={fontSize}
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          {y}
        </Text>
      );
    }
  }
  
  // Origin
  labels.push(
    <Text
      key="origin"
      position={[-0.5, -0.3, 0]}
      fontSize={fontSize}
      color="#333333"
      anchorX="center"
      anchorY="middle"
    >
      0
    </Text>
  );
  
  return <group name="coordinate-labels">{labels}</group>;
}
