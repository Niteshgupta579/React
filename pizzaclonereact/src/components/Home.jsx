import React from 'react'
import "./Home.css";

import { BrowserRouter } from 'react-router-dom';
const Home = () => {
  return (
    <>
    <div className='home'>
      <div id="carouselExampleIndicators" className="carousel slide">
  <div className="carousel-indicators">
    <button
      type="button"
      data-bs-target="#carouselExampleIndicators"
      data-bs-slide-to={0}
      className="active"
      aria-current="true"
      aria-label="Slide 1"
    />
    <button
      type="button"
      data-bs-target="#carouselExampleIndicators"
      data-bs-slide-to={1}
      aria-label="Slide 2"
    />
    <button
      type="button"
      data-bs-target="#carouselExampleIndicators"
      data-bs-slide-to={2}
      aria-label="Slide 3"
    />
  </div>
  <div className="carousel-inner mb-5">
    <div className="carousel-item active">
      <div className='side'>
        <h1 className='slide text-light'>Fast Food Restudent</h1>
      <p className='para ms-5'>Lorem ipsum dolor sit amet perferendis dolorum vero quaerat a fugiat. Consectetur ipsa qui at odio inventore! Itaque dolorem enim quam veritatis?</p>
       <button className='btn btn-danger  button' >Order Now</button>
      </div>
      
    </div>
    <div className="carousel-item">
      <div className='side'>
        <h1 className='slide text-light'>Fast Food Restudent</h1>
      <p className='para ms-5'>Lorem ipsum dolor sit amet consectetur   peferendis dolorum vero quaerat a fugiat. Consectetur ipsa qui at odio inventore! Itaque dolorem enim quam veritatis?</p>
      <button className='btn btn-danger  button' >Order Now</button>
      </div>
    </div>
    <div className="carousel-item">
     <div className='side'>
        <h1 className='slide text-light'>Fast Food Restudent</h1>
      <p className='para ms-5'>Lorem ipsum dolor sit amet consectetur  dolorum vero quaerat a fugiat. Consectetur ipsa qui at odio inventore! Itaque dolorem enim quam veritatis?</p>
       <button className='btn btn-danger  button' >Order Now</button> 
      </div>
    </div>
  </div>
  <button
    className="carousel-control-prev"
    type="button"
    data-bs-target="#carouselExampleIndicators"
    data-bs-slide="prev"
  >
    <span className="carousel-control-prev-icon" aria-hidden="true" />
    <span className="visually-hidden">Previous</span>
  </button>
  <button
    className="carousel-control-next"
    type="button"
    data-bs-target="#carouselExampleIndicators"
    data-bs-slide="next"
  >
    <span className="carousel-control-next-icon" aria-hidden="true" />
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>
    
    </>
    
  
    
   
  )
}

export default Home