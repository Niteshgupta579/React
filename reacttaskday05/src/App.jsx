import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import { users} from "./task_data.js"
import { products } from './task_data.js'
import { employees } from './task_data.js'
import { orders } from './task_data.js'
import { students } from './task_data.js'
import { customers } from './task_data.js'
import { invoices } from './task_data.js'
import { tasks } from './task_data.js'
import { payments } from './task_data.js'
import { attendance } from './task_data.js'
function App() {

  return (
    <>
     <div className='row'>
      <div className="col-sm-3"></div>
      <div className="col-sm-6">
        <h1 className='text-danger '> #this is universe is good</h1>
        <table className='table'>
          <thead className='table-dark'>
            <tr>
              <th>id</th>
              <th>name</th>
              <th>email</th>
              <th>role</th>
              <th>status</th>
            </tr>
          </thead>
          <tbody>
{ users.map((item) => {
    return (
      <tr >
        <td>{item.id}</td>
        <td>{item.name}</td>
        <td>{item.email}</td>
        <td>{item.role}</td>
        <td>{item.status}</td>
      </tr>
    );
  })}
          </tbody>
        </table>
          <hr /> 
          <div className='row'> 
    <table className='table'>
          <thead className='table-dark'>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
{ products.map((item) => {
    return (
      <tr>
        <td>{item.id}</td>
        <td>{item.name}</td>
        <td>{item.category}</td>
        <td>{item.price}</td>
        <td>{item.stock}</td>
      </tr>
    );
  })}
          </tbody>
        </table>
               
          </div>
            <hr /> 
          <div className='row'> 
    <table className='table'>
          <thead className='table-dark'>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Department</th>
              <th>price</th>
              <th>stock</th>
            </tr>
          </thead>
          <tbody>
{ employees.map((item) => {
    return (
      <tr >
        <td>{item.id}</td>
        <td>{item.name}</td>
        <td>{item.department}</td>
        <td>{item.salary}</td>
        <td>{item.city}</td>
      </tr>
    );
  })}
          </tbody>
        </table>         
          </div>
          <hr />
          <div className='row'>
              <table className='table'>
                <thead className='table-dark'>
                  <tr>
                    <th>OrderId</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((item)=>{
                    return(
                    <tr>
                      <td>{item.orderId}</td>
                      <td>{item.customer}</td>
                      <td>{item.amount}</td>
                      <td>{item.payment}</td>
                      <td>{item.status}</td>
                    </tr>)
                  }) }
                </tbody>
              </table>
                </div>
              <hr />

              <div className='row'>
                <table className='table'>
                  <thead className='table-dark'>
                    <tr>
                      <th>Id</th>
                      <th>Name</th>
                      <th>Class</th>
                      <th>Marks</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                     students.map((item)=>{
                      return(
                        <tr>
                          <td>{item.id}</td>
                          <td>{item.name}</td>
                          <td>{item.class}</td>
                          <td>{item.marks}</td>
                          <td>{item.grade}</td>
                        </tr>
                      )
                     }) 
                    }
                  </tbody>
                </table>
             </div>
             <hr />
             <div className='row'>
              <table className='table'>
                <thead className='table-dark'>
                  <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Loyalty</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    customers.map((item)=>{
                      return(
                        <tr>
                          <td>{item.id}</td>
                          <td>{item.name}</td>
                          <td>{item.phone}</td>
                          <td>{item.city}</td>
                          <td>{item.loyalty}</td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
             </div>
             <hr />
             <div className='row'>
                <table className='table'>
                  <thead className='table-dark'>
                    <tr>
                      <th>InvoiceNo</th>
                      <th>Client</th>
                      <th>Total</th>
                      <th>DueDate</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                   invoices.map((item)=>{
                    return (
                      <tr>
                        <td>{item.invoiceNo}</td>
                        <td>{item.client}</td>
                        <td>{item.total}</td>
                        <td>{item.dueDate}</td>
                        <td>{item.status}</td>
                      </tr>
                    )
                   })
                    }
                  </tbody>
                </table>
             </div>
             <hr />
             <div className='row'>
              <table className='table'>
                <thead className='table-dark'>
                  <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Assignee</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  { tasks.map((item)=>{
                      return (
                        <tr>
                          <td>{item.id}</td>
                          <td>{item.title}</td>
                          <td>{item.priority}</td>
                          <td>{item.assignee}</td>
                          <td>{item.status}</td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
             </div>
             <hr />
             <div className='row'>
              <table className='table'>
                <thead className='table-dark'>
                  <tr>
                    <th>Id</th>
                    <th>Payer</th>
                    <th>Method</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    payments.map((item)=>{
                      return (
                        <tr>
                          <td>{item.id}</td>
                          <td>{item.payer}</td>
                          <td>{item.method}</td>
                          <td>{item.amount}</td>
                          <td>{item.status}</td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
             </div>
             <hr />
             <div className='row'>
              <table className='table'>
                <thead className='table-dark'>
                  <tr>
                    <th>Id</th>
                    <th>Employee</th>
                    <th>Date</th>
                    <th>CheckIn</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    attendance.map((item)=>{
                      return(
                        <tr>
                          <td>{item.id}</td>
                          <td>{item.employee}</td>
                          <td>{item.date}</td>
                          <td>{item.checkIn}</td>
                          <td>{item.status}</td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
             </div>
      </div>
   
      
      <div className="col-sm-3"></div>
     </div>
    </>
  )
}

export default App