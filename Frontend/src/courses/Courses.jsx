import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Course from "../components/Course"

import list from "../data/list.json"


function Courses() {

  console.log(list)
  return (
    <>
   <Navbar></Navbar>

   <div className='min-h-screen pt-40'>

    <Course></Course>
    
   
   </div>

  

    <Footer/>

    
     
    
    
    
    
    </>
  )
}

export default Courses
