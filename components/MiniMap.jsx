"use client";

export default function MiniMap({ playerPos }) {

 return (
   <div style={{
      position:"fixed",
      top:"20px",
      right:"20px",
      width:"280px",
      background:"#111",
      color:"white",
      zIndex:999,
      padding:"15px",
      borderRadius:"12px"
   }}>

    <h3>Property Map</h3>

    <div
      style={{
        position:"relative",
        width:"250px",
        height:"250px",
        marginTop:"10px",
        overflow:"hidden",
        borderRadius:"10px"
      }}
    >

      {/* YOUR VILLA MAP IMAGE */}
      <img
        src="/property-map.png"
        alt="Villa Map"
        style={{
          width:"100%",
          height:"100%",
          objectFit:"cover"
        }}
      />

      {/* MOVING RED DOT */}
      <div
        style={{
          position:"absolute",

          left:125 + playerPos.x * 3,

          top:125 + playerPos.z * 3,

          width:"14px",
          height:"14px",

          borderRadius:"50%",

          background:"red",

          border:"2px solid white"
        }}
      />

    </div>

   </div>
 );
}