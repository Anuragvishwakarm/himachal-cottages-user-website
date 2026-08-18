"use client";

import { useGLTF } from "@react-three/drei";

export default function VillaModel(){

 const { scene } = useGLTF("/villa.glb");

 return (
   <primitive
      object={scene}
      scale={2}
      position={[0,0,0]}
   />
 );

}