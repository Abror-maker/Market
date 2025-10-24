import React from 'react'
import './store.css'
import {iphone, Samsung} from './baza'
// import Telefonlar from './telefonlar.jsx'
const store = () => {
  return (
    <div className='main'>
    
    <h1 className="title">APPLE Store</h1>
  <div className="iphone">
     {iphone.map( s=>{
   return <div className="cardi">
    <h1>{s.modeli}</h1>
    <h1>{s.rangi}</h1>
    <h1>{s.yili}</h1>
    <h1>{s.narxi}</h1>
   </div>
   })
   }
  </div>
     <h1 className="title">Samsung Store</h1>
  <div className="samsung">
     {Samsung.map( s=>{
   return <div className="cardss">
    <h1>{s.modeli}</h1>
    <h1>{s.rangi}</h1>
    <h1>{s.yili}</h1>
    <h1>{s.narxi}</h1>
   </div>
   })
   }
  </div>

    </div>
  )
}

export default store
