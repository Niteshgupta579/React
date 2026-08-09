import React from 'react'

const About = () => {
  return (
     <>
     <div className="container py-5">
      <div className="row align-items-center">
        
        {/* Left Side */}
        <div className="col-lg-6">
          <h1 className="fw-bold text-primary mb-4">About Us</h1>

          <p className="text-secondary">
            Welcome to our platform! We are passionate about creating
            high-quality web applications that are modern, responsive,
            and user-friendly.
          </p>

          <p className="text-secondary">
            Our mission is to deliver reliable digital solutions using
            the latest technologies. We focus on clean design,
            performance, security, and the best user experience.
          </p>

          <p className="text-secondary">
            Whether you're exploring our services or learning about our
            journey, we hope you enjoy your experience. Thank you for
            visiting our website.
          </p>

          <button className="btn btn-primary mt-3">
            Learn More
          </button>
        </div>

        {/* Right Side */}
        <div className="col-lg-6 text-center mt-4 mt-lg-0">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
            alt="About"
            className="img-fluid rounded shadow"
          />
        </div>

      </div>
    </div>
     </>
  )
}

export default About