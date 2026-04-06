import React, { useState } from "react";

export default function app(){

  const [value,setValue] = useState("");

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","C","+"
  ]  

  function handlebtnclick(btn){
    if(btn === "C"){
      setValue("")
    }else{
      setValue(value+btn)
    }
  }

  function calculate(){
    setValue(eval(value))
  }

  return (

    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>

      <input readOnly value={value} style={{width:245}}/>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,60px)",gap:5}}>

        {buttons.map((btn) => (
          <button key={btn} onClick={()=> handlebtnclick(btn)} >{btn}</button>
        ))}

        <button style={{gridColumn:"span 4"}} onClick={()=>calculate()}>=</button>  
      </div>
    </div>
  )
}