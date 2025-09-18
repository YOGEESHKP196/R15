import React from 'react'
import './nav.css'
import { Link } from 'react-router-dom'
function Nav() {
  return (
    <>
    <div className="nav">
        <ul className="navItems">
            <li className="navItem"><Link to='./home'>HOME</Link></li>
            <li className="navItem"><Link to='./login'>Login</Link></li>
            <li className="navItem"><Link to='./About'>About</Link></li>
            <li className="navItem"><Link to='./ContactUs'>ContactUs</Link></li>
        </ul>
    </div>
    </>
  )
}

export default Nav