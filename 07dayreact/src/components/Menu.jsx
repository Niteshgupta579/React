import React from 'react'
import { Link } from 'react-router-dom'
const Menu = () => {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">
      Navbar
    </a>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="about">
            About
          </Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" to="services">
            Services
          </Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" to="*">
            Notfound
          </Link>
        </li>
           <li className="nav-item">
          <Link className="nav-link" to=":id">
            Dynamic
          </Link>
        </li>
        
        <li className="nav-item">
         
        </li>
      </ul>
      
    </div>
  </div>
</nav>

    </>
  )
}

export default Menu