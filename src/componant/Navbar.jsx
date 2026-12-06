
import React, { useContext } from 'react'
import './navbar.css'
import { Link, useNavigate } from 'react-router-dom'
import { Conexapi } from '../dadi/Conexapi.jsx'

const Navbar = () => {

  const navigate = useNavigate()

  const {
    setIsLoggedIn,
    setIsAuthenticated
  } = useContext(Conexapi)

  const handleLogout = () => {
    setIsAuthenticated(false)
    setIsLoggedIn(true)
    navigate('/login')
  }

  return (
    <div className="navbar">

      <h1 className="la">LOGO</h1>

      <div className="item">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="l">
        <h1 onClick={handleLogout}>Logout</h1>
      </div>

    </div>
  )
}

export default Navbar
