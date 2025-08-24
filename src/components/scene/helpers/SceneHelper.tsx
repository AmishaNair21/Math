"use client"
import { Grid, GizmoHelper, GizmoViewport, Stats } from "@react-three/drei";
import { useControls } from "leva";

export default function SceneHelpers() {
  const { 
    showGrid, 
    gridSize, 
    cellSize,
    showStats,
    showGizmo,
    showYAxisGrid 
  } = useControls("Scene Helpers", {
    showGrid: true,
    showYAxisGrid: true, // New control for Y-axis grids
    gridSize: { value: 10, min: 5, max: 50, step: 5 },
    cellSize: { value: 1, min: 0.5, max: 5, step: 0.5 },
    showStats: true,
    showGizmo: true,
  });

  return (
    <>
      {/* X-Z Grid Helper (horizontal plane) */}
      {showGrid && (
        <Grid 
          args={[gridSize, gridSize]} 
          cellSize={cellSize} 
          cellThickness={0.5} 
          cellColor="#6f6f6f" 
          sectionSize={5} 
          sectionThickness={1} 
          sectionColor="#9d4b4b" 
          fadeDistance={30} 
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={true}
        />
      )}

      {/* Y-Z Grid Helper (vertical plane facing X direction) */}
      {showYAxisGrid && (
        <Grid 
          args={[gridSize, gridSize]} 
          cellSize={cellSize} 
          cellThickness={0.5} 
          cellColor="#6f6f6f" 
          sectionSize={5} 
          sectionThickness={1} 
          sectionColor="#9d4b4b" 
          fadeDistance={30} 
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={true}
          rotation={[0, 0, Math.PI / 2]} // Rotate to make it vertical (Y-Z plane)
        />
      )}

      {/* X-Y Grid Helper (vertical plane facing Z direction) */}
      {showYAxisGrid && (
        <Grid 
          args={[gridSize, gridSize]} 
          cellSize={cellSize} 
          cellThickness={0.5} 
          cellColor="#6f6f6f" 
          sectionSize={5} 
          sectionThickness={1} 
          sectionColor="#9d4b4b" 
          fadeDistance={30} 
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={true}
          rotation={[Math.PI / 2, 0, 0]} // Rotate to make it vertical (X-Y plane)
        />
      )}

      {/* Performance Stats */}
      {showStats && (
        <Stats 
          showPanel={0} 
          className="stats-panel"
        />
      )}
      
      {/* Viewport Gizmo */}
      {showGizmo && (
        <GizmoHelper alignment="top-right" margin={[80, 80]}>
          <GizmoViewport 
            axisColors={['#9d4b4b', '#2f7f4f', '#3b5b9d']} 
            labelColor="white"
          />
        </GizmoHelper>
      )}
    </>
  );
}
