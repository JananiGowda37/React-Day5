import React from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import {ThemeContext} from "../context/ThemeContext"
import "../styles/Navbar.css"

const Navbar = () => {
    const {toggleTheme}=useContext(ThemeContext)
  return (
    <nav className='navbar'>
        <h2>Student Portal</h2>
        <div>
           <Link to="/">Home</Link> 
           <Link to="/feedback">Feedback</Link>
           <Link to="/about">About</Link>
           <Link to="/login">Login</Link>
           <button onClick={toggleTheme}>Toggle theme</button>
        </div>

    </nav>
  )
}

export default Navbar