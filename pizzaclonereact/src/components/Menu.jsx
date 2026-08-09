import React from 'react'
import { Link } from 'react-router-dom'
const menuItems = [
  { id: 1, name: "Pizza", price: "₹299", img: "f1.png" },
  { id: 2, name: "Burger", price: "₹199", img: "f2.png" },
  { id: 3, name: "Pasta", price: "₹249", img: "f4.png" },
  { id: 4, name: "Sandwich", price: "₹149", img: "f6.png" },
  { id: 5, name: "Pizza", price: "₹229", img: "f3.png" },
  { id: 6, name: "Fries", price: "₹129", img: "f5.png" },
  { id: 7, name: "Momos", price: "₹159", img: "f9.png" },
  { id: 8, name: "Roll", price: "₹189", img: "images.jpg" },
  { id: 9, name: "Paneer", price: "₹279", img: "panner.jpg" },
  { id: 10, name: "Coffee", price: "₹99", img: "a.jpg" },
  { id: 11, name: "Cold Drink", price: "₹79", img: "d.jpg" },
  { id: 12, name: "Ice Cream", price: "₹149", img:"ice.jpg" },
];
const Menu = () => {
  return (
    <>
   <div className="container my-5">
      <h2 className="text-center mb-4">Our Menu</h2>

      <div className="row">
        {menuItems.map((item) => (
          <div className="col-lg-4 col-md-6 col-12 mb-4" key={item.id}>
            <div className="card shadow h-100">
              <img
                src={item.img}
                className="card-img-top"
                alt={item.name}
                style={{height:"250px",objectFit:"cover"}}
              />

              <div className="card-body bg-danger d-flex flex-column rounded-left-start">
                <h5 className="card-title bg-danger">{item.name}</h5>
                <p className="card-text bg-danger">
                  Delicious {item.name} available here.
                </p>

                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <h5>{item.price}</h5>
                  <button className="btn btn-warning rounded-pill">
                    Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default Menu