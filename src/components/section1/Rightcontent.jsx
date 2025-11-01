import React from 'react'
import Arrow from './Arrow'

const Rightcontent = () => {
  return (
    <div className='bg-blue-500 overflow-hidden relative h-120 w-2/3 rounded-3xl '>
        
        <img className=' object-cover h-full w-full' src="https://plus.unsplash.com/premium_photo-1689700526675-883c3578e7b9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29kaW5nJTIwc2VydmljZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900" alt="" />
        
        <div className="absolute top-0  flex p-10 h-full w-full">
             <p className='text-white text-xl flex-col mt-85'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis optio reiciendis assumenda doloribus at sit dolorum quas tempora quam. Dolor, vitae. Consequatur similique error rem repudiandae </p>
            <Arrow/>
        </div>
    </div>
  )
}

export default Rightcontent