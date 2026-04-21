import React, { useState } from "react";

export default function app(){

  const [leaves,setLeaves] = useState({
    casual:10,
    medical:10
})

  function apply_leave(type){

    if(leaves[type] === 0){
      alert(`No ${type} leaves left`)
    }else{
      setLeaves({
        ...leaves , [type]:leaves[type] - 1
      })  
    }
  }

  return (

    <div>
      <h1>Leave Mangement System</h1>

      <h3>Casual leaves remaining : {leaves.casual} </h3>
      <button onClick={()=>apply_leave("casual")}>apply casual leave</button>

      <h3>Medical leaves reamining: {leaves.medical}</h3>
      <button onClick={()=>apply_leave("medical")}>apply medical leaves</button>
    </div>
  )
}