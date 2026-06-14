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

      <button onClick={()=> setCount(count-1)}>
        decrease
      </button>
    </div>
  ) 
}

function Form(){
  const[text,setText] = useState('');
  return (
    <div>
      <input 
      type = "text"
      value = {text}
      onChange = {(e) => setText(e.target.value)}
      placeholder="type somthing"
      />
      <p>you type: {text}</p>
    </div>
  )
}

function App() {
  return (
    <div>
      <Counter />

      <hr />

      <Form />

      <hr />

      <input
        placeholder="Click me"
        onFocus={() =>
          alert("Input Focused")
        }
        onBlur={() =>
          alert("Input Left")
        }
      />
    </div>
  );
}

export default App;

//export default Counter;
//export default App