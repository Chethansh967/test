import React from 'react'

export const Childone = ({name}) => {
    console.log("child rendering")
  return (
    <div>
      child component {name}
    </div>
  )
}

export const  Memosized=React.memo(Childone);
