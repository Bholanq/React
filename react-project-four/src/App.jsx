
import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Button from './components/Button';

function App() {
  
      const [count,setcount] = useState(0);
    
      function handleclick(){

        setcount(count+1);
      }

  return (
    <div>
      <Button handleclick = {handleclick}
      text = "click me">
      <h1>{count}</h1>
      </Button>
    </div>
  )
}

export default App
