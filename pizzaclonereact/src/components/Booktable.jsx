import React from 'react'

const Booktable = () => {
  return (
    <div className='row'>
      <div className="col-sm-1 d-flex"></div>
      
      <div className="col-sm-5">
        <div className='row'>
          <h1 className='mt-5'>Book A Table</h1>
          <input type="text" placeholder='Your Name' className='form-control ms-3 mb-3' />
          <input type='number' placeholder='Phone Number' className='form-control ms-3 mb-3'/>
          <input type ="email" placeholder='Your Email' className='form-control ms-3 mb-3'/>
          <select className="form-select form-control ms-3">
  <option>1</option>
  <option>2</option>
  <option>3</option>
  <option>4</option>
  <option>5</option>
</select>
<input type="date" placeholder='Enter the data'className='form-control ms-3 mt-3' />
 <input type="submit" value="BOOK NOW" className='btn btn-warning ms-3 mt-5'  />
        </div>
      </div>
      <div className="col-sm-5 mt-5 ms-5 rounded">
        <iframe className='b '
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51656.83424270909!2d83.37807615!3d26.759042299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39914313f8e5312d%3A0x195b942e5987014a!2sBaati%20Chokha%20Restaurant%20Gorakhpur!5e1!3m2!1sen!2sin!4v1784291126329!5m2!1sen!2sin"
  width={500}
  height={400}
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
/>

      </div>
      <div className="col-sm-1"></div>
    </div>
  )
}

export default Booktable