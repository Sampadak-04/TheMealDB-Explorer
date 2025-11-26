import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav className='navbar'>
        <div className='flex items-center'>
            <img src="./logo.png" className="logo" alt="logo" />
            <Link to="/" className='header-title cursor-pointer'>TheMealDB</Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
