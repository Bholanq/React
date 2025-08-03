import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  //create state
  //manage state
  //change state
  //sabhi child me state ko sync karwadunga
  const [name,setname] = useState('');

  return (
    <div>
     <Card name = {name} setname = {setname}/>
     <p>im in parent comp and value of name is {name}</p>
    </div>
  )
}

export default App
