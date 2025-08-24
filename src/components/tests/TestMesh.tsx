"use client";
import {useControls} from 'leva';

const TestMesh = () => {
    const {position,color,wireframe,scale} = useControls("Test Mesh",{
        position:{value:[0,0,0], step:0.1},
        color:"#ff6b6b",
        wireframe:false,
        scale:{value:1,min:0.1,max:3, step:0.1},
    })
  return (
    <mesh>
        <boxGeometry args={[2,2,2]}/>
        <meshStandardMaterial color={color} wireframe={wireframe}/>
    </mesh>
  )
}

export default TestMesh