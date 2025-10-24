import React from 'react'
import './store.css'
const Moshina = (props) => {
  return (
    <div className='card'>
      <h1>{props.modeli}</h1>
      <h3>{props.rangi}</h3>
      <h4>{props.yili}</h4>
      <h2>{props.narxi}</h2>
    </div>
  )
}

export default Moshina
