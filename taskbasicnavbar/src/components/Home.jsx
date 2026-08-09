import React from 'react';
import About  from '../components/About'
import Services from "../components/Services";
import Contact from "../components/Contact";
const Home = () => {
  return (
    <>
    <div className="container text-center mt-5">
  <h1 className="display-4 fw-bold">
    Welcome to Our Platform
  </h1>

  <p className="lead mt-3">
    Create, Learn, and Grow with modern web technologies.
    Join us today and start your journey.
  </p>

  <button className="btn btn-primary me-3">
    Get Started
  </button>

  <button className="btn btn-outline-dark">
    Learn More
  </button>
</div>
    </>
  )
}

export default Home