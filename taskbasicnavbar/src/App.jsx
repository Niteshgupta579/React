import React from 'react'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import {BrowserRouter,Routes,Route,Link} from  "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Services from "./components/Services";
import NotFound from "./components/NotFound";
import Main from './components/Main';
const App = () => {
  return (
    <>
    <BrowserRouter>
    <Main/>
    <About/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path='/about' element={<About/>}/>  
      <Route path ="/contact" element={<Contact/>}/>
 
      <Route path ="/services" element={<Services/>}/>
      <Route path='*' element={<NotFound/>}/>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App