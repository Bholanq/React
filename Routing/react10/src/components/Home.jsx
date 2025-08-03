import React from 'react'
import { useNavigate } from 'react-router-dom';


const Home = () => {

    const navigate = useNavigate();
    function handlclick(){
        navigate('/about');
    }
  return (
    <div>
      HomePage
      <button onClick={handlclick}>Move to about Page</button>
    </div>
  )
}

export default Home;