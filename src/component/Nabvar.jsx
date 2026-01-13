import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router'
import { Facebook, Instagram, MapPin, Menu, X, Youtube } from 'lucide-react'

function Nabvar() {
  const [open, setOpen] = useState(false)

  const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });
};


  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md rounded px-4 py-3 flex justify-between items-center">

      {/* Logo */}
      <img className="w-10" src={assets.logo} alt="logo" />

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 font-medium text-gray-700">
        <NavLink  onClick={() => scrollToSection("home")} to="/home">Home</NavLink>
        <NavLink  onClick={() => scrollToSection("about")} to="/about">About</NavLink>
        <NavLink  onClick={() => scrollToSection("events")} to="/events">Events</NavLink>
        <NavLink  onClick={() => scrollToSection("gallery")} to="/gallery">Gallery</NavLink>
        <NavLink  onClick={() => scrollToSection("contact")} to="/contact">Contact</NavLink>
      </div>

      <div className='flex gap-3'>
           <a className='text-gray-500' href="https://www.instagram.com/sonamemorial?igsh=YmRwZ2ozMzlrdGNo"><Instagram/></a>
           <a className='text-gray-500' href=""> <Facebook /></a>
           <a className='text-gray-500' href="https://youtube.com/@sonamemorialpublicschool?si=casSE5H948vrGAty"><Youtube /></a>
           <a className='text-gray-500' href="https://maps.app.goo.gl/9t5tgVVE8ifGA2qn8">  <MapPin /></a>
      </div>

      {/* Mobile */}
      <button onClick={() => setOpen(!open)} className="md:hidden">
        {open ? <X /> : <Menu />}
      </button>

      {open && (
        <div className="absolute top-16 left-0 w-full bg-white flex flex-col items-center gap-4 py-6 md:hidden shadow-lg">
          

        <NavLink    onClick={() => scrollToSection("home")} to="/home">Home</NavLink>
        <NavLink    onClick={() => scrollToSection("about")} to="/about">About</NavLink>
        <NavLink    onClick={() => scrollToSection("events")} to="/events">Events</NavLink>
        <NavLink    onClick={() => scrollToSection("gallery")} to="/gallery">Gallery</NavLink>
        <NavLink    onClick={() => scrollToSection("contact")} to="/contact">Contact</NavLink>
        </div>
      )}
    </nav>
  )
}

export default Nabvar
