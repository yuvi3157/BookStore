import React from 'react'
import Home from './home/Home.jsx'
import Courses from './courses/Courses.jsx'
import { Route, Routes } from "react-router-dom"



function App() {
  return (
    <>
    {/* <Home></Home> */}



    <Routes>
      <Route path="/" element={<Home/>} />

      <Route path="/course" element={<Courses/>} />

 

    </Routes>


 

  
    
    
    
    </>
  )
}

export default App
