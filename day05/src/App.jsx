import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'

function App() {
  const data =[{
    srno:1,
    name:"nitesh",
    mobile:8953154828,
    email:"nniteshgupta@gmail.com"
  },
{
  srno:2,
  name:"rohan",
  mobile:6789456745,
  email:"rohan@gmail.com"

}]
    return (
    <div className='row'>
      <div className="col-sm-3"></div>
      <div className="col-sm-6 text-center"><h1 className='text-danger'>#welcome to wonder the world of universe</h1> 
        <table className='table'>
          <thead className='table-dark'>
            <tr>
              <th>Sr.No</th>
              <th>Name</th>
              <th>mobile</th>
              <th>email</th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((item)=>{
                return (<>
                 <tr><td>{item.srno}</td> <td>{item.name}</td> <td>{item.mobile}</td> <td>{item.email}</td></tr>
          
        
                </>)
              })
            }
             </tbody>
        </table>
      </div>
      <div className="col-sm-3"></div>
    </div>
  )
}

export default App