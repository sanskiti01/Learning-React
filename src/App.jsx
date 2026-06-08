import { useState } from "react";
import "./App.css";

function Counter(){
  const[count,setCount]=useState(0)
  return(
    <div>
      <h1>{count}</h1>
      <button onClick={()=> setCount(count+1)}>
        increase
      </button>
    </div>
  ) 
}

export default Counter;