import React from 'react'
import lovepic from '../assets/id2.jpg'
import "./UserCard.css"

const UserCard = (props) => {
  return (
    <div className='user-container'>
      <p id='user-name'>{props.name}</p>
      <img id='user-img' src={lovepic} alt='love'></img>
      <p id='user-desc'>Description</p>
    </div>
  )
}

export default UserCard
