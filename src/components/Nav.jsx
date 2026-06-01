import React from 'react'
import { Link } from 'react-router-dom'
import "../Style/Nav.css"
const Nav = () => {
  return (
    <nav>
<Link to={'/'} >Home </Link>
<Link to={'/LOGIN'} >Login </Link>
<Link to={'/register'} >Register </Link>  
    </nav>
  )
}

export default Nav