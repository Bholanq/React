import React, { useState } from 'react'
import "./Counter.css"
const Counter = () => {

  //component state
  const [count,setstate] = useState(1);
  return (
    <div className='counter-container'>
        <p id='para'>You have clicked {count} times</p>
      <button id='btn' onClick={()=>{setstate(count+1)}}>Click me</button>
    </div>
  )
}

export default Counter