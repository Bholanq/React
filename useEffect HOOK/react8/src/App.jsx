import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'


function App() {

  //first ->side effect function
  //second -> cleanup function
  //third ->comma seperated dep list


  //variation:1
  //runs on every render

  // useEffect(()=>{
  //   alert("I will run on each render");
  // })

  //variation 2
  //runs only on the first render
  // useEffect(()=>{
  //   alert("I will run only on first render");
  // },[])



  const[count,setcount] = useState(0);
  // useEffect(()=>{
  //   first
  //   return () =>{
  //     second
  //   }
  // },[third])
    
  //variation 3 single dependency
    // useEffect(()=>{
    // alert("I will run everytime count is updated");
    // },[count]);

    const[total,settotal] = useState(1);
    //variation 4 multiple dependency
    // useEffect(()=>{
    // alert("I will run everytime count is updated");
    // },[count,total]); 

      //variation 5 clean up function
    useEffect(()=>{
    alert("I will run everytime count is updated");
    return(()=>{
      alert("count is unmounted form UI");
    })
    },[count]);


  function handleclick(){
    setcount(count+1);
  }

  return (
    <div>
      <button onClick={handleclick}>
        Click
      </button>
      <h1>Count is {count}</h1>
    </div>
  )
}

export default App
