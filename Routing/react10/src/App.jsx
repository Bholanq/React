import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter, Route, RouterProvider} from "react-router-dom";
import Dashboard from './components/Dashboard';
import About from './components/About';
import Home from './components/Home';
import Navbar from './components/Navbar';
import ParamComp from './components/ParamComp';

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
        <Navbar/>
        <Home/>
        
      </div>
      
    },
    {
      path:"/about",
      element:      
      <div>
        <Navbar/>
        <About/>
 
      </div>
    },
    {
      path:"/dashboard",
      element:
      <div>
        
        <Navbar/>
        <Dashboard/>
        
      </div>
    },
    {
      path : "/student/:id",
      element:
      <div>
        <Navbar/>
        <ParamComp/>
      </div>
    }

  ]
);

function App() {
  return (
    <div>
     <RouterProvider router={router}/>
    </div>
  )
}

export default App
