import React from 'react'

const Button = (props) => {
  return (

    <div>
        {props.children}
    <button onClick={props.handleclick}>
        Click EM
    </button>
    </div>
  )
}

export default Button
