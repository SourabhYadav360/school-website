import React from 'react'
import Nabvar from './Nabvar'

function Home() {
  return (
    <div>
      <Nabvar />

      {/* Hero Section */}
      <div id='home' className="relative w-full h-[280px] md:h-[450px] rounded-xl overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src="https://media.istockphoto.com/id/1320974387/photo/child-studying.jpg?s=612x612&w=0&k=20&c=--hqxUeXJmqErCFIFdFJPxzwX6qKlsQ0l0o8K6OXFcE="
          alt=""
        />

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-blue-900/60 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-2xl md:text-4xl font-bold">
            SONA MEMORIAL HIGHER SECONDARY SCHOOL
          </h1>
          <p className="mt-2 text-sm md:text-base">
            Narmadapuram (M.P.) • Since 1999
          </p>
          
        </div>
      </div>

      {/* Marquee */}
      <div className="w-full overflow-hidden bg-blue-700 text-white py-2 mt-4 rounded">
        <p className="whitespace-nowrap marquee font-medium tracking-wide">
          Admissions Open | SONA Memorial Higher Secondary School • Admissions Open | SONA Memorial Higher Secondary School •   Admissions Open | SONA Memorial Higher Secondary School • Admissions Open | SONA Memorial Higher Secondary School •
        </p>
        
      </div>
    </div>
  )
}

export default Home
