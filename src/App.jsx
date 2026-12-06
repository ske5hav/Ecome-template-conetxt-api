
import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Cart from './produt/card.jsx'
import Login from './componant/Login.jsx'
import Signup from './componant/Singup.jsx'
import Navbar from './componant/Navbar.jsx'
import Home from './produt/Home.jsx'
import Contact from './produt/Contact.jsx'
import Front from './produt/Front.jsx'

import { Conexapi } from './dadi/Conexapi.jsx'

const App = () => {

  const {
    isLoggedIn,
    setIsLoggedIn,
    isAuthenticated
  } = useContext(Conexapi)

  return (
    <div>

      {isAuthenticated && <Navbar />}

      <Routes>

        {/* Login / Signup */}
        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/" />
              : isLoggedIn
                ? <Login setIsLoggedIn={setIsLoggedIn} />
                : <Signup setIsLoggedIn={setIsLoggedIn} />
          }
        />

        {/* Front Page */}
        <Route
          path="/"
          element={
            isAuthenticated
              ? <Home />
              : <Navigate to="/login"  />
          }
        />

        {/* Home Page */}
        <Route
          path="/home"
          element={
            isAuthenticated
              ? <Home />
              : <Navigate to="/login" />
          }
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            isAuthenticated
              ? <Cart />
              : <Navigate to="/login" />
          }
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={
            isAuthenticated
              ? <Contact />
              : <Navigate to="/login" />
          }
        />

      </Routes>

    </div>
  )
}

export default App
