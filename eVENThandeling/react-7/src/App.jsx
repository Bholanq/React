import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  function click(){
    alert("I am clicked")
  }
  function handlehover(){
    alert("YOUVE ENTERED THE WRONG HOUSE FOOL");
  }

  function handlechange(e){
    console.log(e.target.value);
  }

  function handlesubmit(e){
    e.preventDefault();
    console.log("submitted");
  }

  return (
     <div>
      <form onSubmit={handlesubmit}>
        <input type='text' onChange={(e) =>{handlechange(e)}}></input>
        <button type='submit'>Button</button>
      </form>
      
    </div>
  )
}

export default App
