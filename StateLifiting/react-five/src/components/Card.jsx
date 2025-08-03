import React from 'react'

const Card = (prop) => {
  return (
    <div>
     <input type='text' onChange={(e) =>prop.setname(e.target.value)}/>
    <p>name state variable ki value : {prop.name}</p>
    </div>
  )
}

export default Card
