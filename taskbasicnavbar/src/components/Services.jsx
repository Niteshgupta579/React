import React from 'react'

const Services = () => {
  return (
    <>
    
  <div className="container py-5">
    <div className="text-center mb-5">
      <h1 className="fw-bold text-primary">Our Services</h1>
      <p className="text-muted">
        We provide high-quality digital solutions to help businesses grow and
        succeed.
      </p>
    </div>

    <div className="row g-4">
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm text-center p-3">
          <div className="card-body">
            <h4 className="card-title">Web Design</h4>
            <p className="card-text">
              Modern, responsive, and attractive website designs for your
              business.
            </p>
            <button className="btn btn-primary">Read More</button>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm text-center p-3">
          <div className="card-body">
            <h4 className="card-title">React Development</h4>
            <p className="card-text">
              Fast and dynamic web applications built with React.js and modern
              technologies.
            </p>
            <button className="btn btn-primary">Read More</button>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm text-center p-3">
          <div className="card-body">
            <h4 className="card-title">UI/UX Design</h4>
            <p className="card-text">
              User-friendly interfaces that provide a smooth and engaging user
              experience.
            </p>
            <button className="btn btn-primary">Read More</button>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm text-center p-3">
          <div className="card-body">
            <h4 className="card-title">Support</h4>
            <p className="card-text">
              Reliable maintenance and technical support to keep your website
              running smoothly.
            </p>
            <button className="btn btn-primary">Read More</button>
          </div>
        </div>
      </div>
    </div>
  </div>

    </>
  )
}

export default Services