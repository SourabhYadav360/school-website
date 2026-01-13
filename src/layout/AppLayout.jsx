import React, { useState } from 'react'
import Home from '../component/Home'
import About from '../component/About'
import Events from '../component/Events'
import Gallery from '../component/Gallery'
import Contact from '../component/Contact'
import Fotter from '../component/Fotter'




function AppLayout() {
  
  return (
    <div className="flex flex-col gap-10 w-[95%]  mx-auto bg-gray-50 rounded-xl ">
      
    
      <Home />
      <About />
      <Events/>
      <Gallery/>
      <Contact/>
      <Fotter/>
      
      

     
      
      
      
    </div>
  )
}

export default AppLayout

