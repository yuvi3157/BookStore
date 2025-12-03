import React from 'react'
import photo from "../data/photo.jpg"



function Banner() {
  return (
    <>
    <div className='max-w-screen-2x1 container mx-auto md:px-20 px-4 flex flex-col md:flex-row order-2 md:order-1 my-30'>
    <div className="space y-12">
      <div className='w-full md:1/2'>
    <h1 className="text-4xl font-bold">
      Hello ,Welcome here to learn something {" "}
      <span className="text-pink-600">new Here!!!</span>
      </h1>

      <p className="text-2xl mt-5">This is basically a practise session over web development on concepts of mern .library management system are the best project that i can make to understands the concepts of mern i think</p>

      <input type="text" placeholder="Type here" className="input mt-2" />
    
    </div>
    <button className="btn btn-secondary mt-3">Secondary</button>
    </div>

    <div className='w-full md:1/2'>
    <img src={photo} alt="book photos" className="w-120 h-90 mt-8 ml-6 order-1" />
    
    </div>

   



    </div>
    
    
    </>
  )
}

export default Banner
