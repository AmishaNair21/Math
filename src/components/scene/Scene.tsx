"use client"
import TestMesh from "../tests/TestMesh";
import Lighting from "../lightings/Lighting1";
import SceneHelpers from "../scene/helpers/SceneHelper";
import CameraControls from "../scene/camera/CameraControls";
import CoordinateLabels from "../maths/CoordinateSystem";


export default function Scene() {
  return (
    <>
      {/* Lighting Setup */}
      <Lighting />
      
      {/* 3D Objects */}
      <CoordinateLabels />
      
      {/* Camera Controls */}
      <CameraControls />
      
      {/* Scene Helpers (Grid, Stats, Gizmo) */}
      <SceneHelpers />
    </>
  );
}