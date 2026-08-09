import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import { BrowserRouter, Routes,Route,Link } from 'react-router-dom'
import  Navbar from './components/Navbar'
import Home from './components/Home'
import Menu from './components/Menu'
import About from './components/About'
import Booktable from './components/Booktable'
import Footer from './components/Footer'
import './index.css'
const App = () => {
  return (
    <>
    
    <Navbar/>
     <Routes>
      <Route path='/'element={<Home/>} />
      <Route path='/menu'element={<Menu/>} />
      <Route path='/about' element ={<About/>}/>
      <Route path='/booktable' element={<Booktable/>} />
    </Routes>
    
    <Footer/>
   
  
    </>
  )
}

export default App