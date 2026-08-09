import React from 'react'

const Contact = () => {
  return (
    <>

  <div className="container py-5">
    <div className="text-center mb-5">
      <h1 className="fw-bold text-primary">Contact Us</h1>
      <p className="text-muted">
        We'd love to hear from you! Fill out the form below and our team
        will get back to you as soon as possible.
      </p>
    </div>

    <div className="row">
      {/* Contact Form */}
      <div className="col-md-7">
        <div className="card shadow p-4">
          <h3 className="mb-4">Send a Message</h3>

          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Subject</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter subject"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              className="form-control"
              rows="5"
              placeholder="Write your message..."
            ></textarea>
          </div>

          <button className="btn btn-primary w-100">
            Send Message
          </button>
        </div>
      </div>

      {/* Contact Info */}
      <div className="col-md-5 mt-4 mt-md-0">
        <div className="card shadow p-4 h-100">
          <h3 className="mb-4">Contact Information</h3>

          <p><strong>📍 Address:</strong> 123 Main Street, Gorkahpur, India</p>
          <p><strong>📞 Phone:</strong> +91 89531 54828</p>
          <p><strong>📧 Email:</strong> contact@example.com</p>
          <p><strong>🕒 Office Hours:</strong> Mon - Fri, 9:00 AM - 6:00 PM</p>

          <hr />

          <p className="text-muted">
            Feel free to contact us for any questions, suggestions, or
            support. We are always happy to help.
          </p>
        </div>
      </div>
    </div>
  </div>

    </>
  )
}

export default Contact