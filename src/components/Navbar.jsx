import React from 'react'
import { NavLink } from 'react-router-dom'
import icon from '../assets/icon.svg'

const Navbar = () => {
  return (
    <div className='flex rounded-2xl flex-row gap-20 mx-9 mt-4 p-3 bg-sky-100'>
      <NavLink to='/' className=' flex items-center gap-3 no-underline hover:underline transition-all duration-300 ease-in-out hover:text-sky-600 hover:scale-105'>
      <img src={icon} alt="icon" className='w-5 h-5 '/>

       <span>Home</span>
      </NavLink> 
      <NavLink to='/pastes' className='no-underline hover:underline transition-all duration-300 ease-in-out hover:text-sky-600 hover:scale-105'>
        Pastes 
      </NavLink>
    </div>
  )
}

export default Navbar
