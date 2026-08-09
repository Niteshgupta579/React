import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
const Navbar = () => {
  return (
    <>
     <nav className="navbar navbar-expand-lg bg-dark text-light">
  <div className="container inner1 ">
    <Link className="navbar-brand  text-light" to="/">
     Fenee 
    </Link>
    <button
      className="navbar-toggler text-light"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon text-light" />
    </button>
    <div className="collapse navbar-collapse text-white" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 a">
        <li className="nav-item a1">
          <Link className="nav-link active text-light" aria-current="page" to="/">
            HOME
          </Link>
        </li>
        <li className="nav-item a1">
          <Link className="nav-link text-light" to="/menu">
            MENU
          </Link>
        </li>
       
       <li className="nav-item  a1">
          <Link className="nav-link text-light" to="/about">
            ABOUT
          </Link>
        </li>
        <li className="nav-item a1">
          <Link className="nav-link text-light" to="/booktable">
            BOOK TABLE
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

    </>
  )
}

export default Navbar