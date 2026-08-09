import React from 'react'
import './About.css'
const About = () => {
  return (
    <div className='container-fluid c1 '>
      <div className='row align-items-center'>
      <div className="col-lg-6 col-md-6 col-12  d-flex">
        <img className='img-fluid ms-5 mt-5 ml-5 mb-5' src="about-img.png"  alt="" />
      </div>
      <div className="col-lg-6 col-md-6 col-12 d-flex flex-column  ">
        <h2 className='inner ms-5'>We Are Feane</h2>
        <p className='inner1  '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Hic, molestiae voluptatum modi officia tempore maiores, optio tenetur impedit perspiciatis consequatur quasi quaerat nostrum deleniti. Minima aspernatur minus fuga nulla odio!</p>
        <button className='btn btn-danger a '>Read More</button>
      </div>
      </div>
    </div>
  )
}

export default About