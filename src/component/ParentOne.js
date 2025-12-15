import React from 'react'
import { useState } from 'react'
import {Memosized} from './Childone'

const ParentOne = () => {
    const[count,setCount]=useState(0)
    const[name,setName]=useState('dhoni')

    console.log("parent rendering")
  return (
    <div>
      <button onClick={()=>setCount((i)=>i+1)}>count{count}</button>
      <button onClick={()=>setName('chethan')}> name{name}</button>
      <Memosized name={name}/>
    </div>
  )
}

export default ParentOne
