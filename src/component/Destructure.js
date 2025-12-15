import React from 'react'

const Destructure = () => {
    const arr=[1,2,3,4,5,6]
    const key=[...arr]
  return (
    <div>
      <h1>
        <ul>
            {key.map((key,index)=>(
                <li key={index}>
                     {key}
                </li>
            ))}
        </ul>
      </h1>
    </div>
  )
}

export default Destructure
