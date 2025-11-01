import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page = () => {
  return (
    <div className='p-10 flex   gap-10 item-center justify-between '>
        <Leftcontent/>
        <Rightcontent/>
        
    </div>

  )
}

export default Page