import React from 'react'

const Es6Prac = () => {

const person=[
    {
    name:'virat',
    age:'36',
    country:'RCB'
   },
   {
    name:'dhoni',
    age:'41',
    country:'CSK'
   },
   {
    name:'rohit',
    age:'32',
    country:'MI'
   }
]
 const display=(per)=>{
    console.log(per)
 }
  return (
    <div>
        {/* <ul>
      {
        person.map((per,index)=>(
           <li key={index}>{per.name}</li>
        ))
      }
      </ul> */}

      <ul>
        {
           person.filter((per,index)=>(
            <li key={index}>
                {per.age>20}?display(per):dispaly(per)
            </li>
           ))
        }
      </ul>
    </div>
  )
}

export default Es6Prac
