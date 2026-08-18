"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";

export default function WalkControls({ setPlayerPos }) {

 const player = useRef();

 const keys = useRef({
   w:false,
   a:false,
   s:false,
   d:false
 });

 useEffect(() => {

   const down=(e)=>{

      const k=e.key.toLowerCase();

      if(keys.current[k]!==undefined){
         keys.current[k]=true;
      }

   };

   const up=(e)=>{

      const k=e.key.toLowerCase();

      if(keys.current[k]!==undefined){
         keys.current[k]=false;
      }

   };

   window.addEventListener("keydown",down);
   window.addEventListener("keyup",up);

   return ()=>{

      window.removeEventListener("keydown",down);
      window.removeEventListener("keyup",up);

   };

 },[]);

 useFrame(()=>{

   if(!player.current) return;

   if(keys.current.w)
      player.current.position.z -=0.08;

   if(keys.current.s)
      player.current.position.z +=0.08;

   if(keys.current.a)
      player.current.position.x -=0.08;

   if(keys.current.d)
      player.current.position.x +=0.08;


   setPlayerPos({
      x:player.current.position.x,
      z:player.current.position.z
   });

 });

 return(

   <mesh ref={player} position={[0,1,10]}>

      <boxGeometry args={[1,1,1]}/>

      <meshBasicMaterial visible={false}/>

   </mesh>

 );

}