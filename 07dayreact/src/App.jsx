import React from 'react'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Menu from './components/Menu'
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Notfound from './components/Notfound'
import Dynamic from './components/Dynamic'
function App() {
  return (
    <>
    <BrowserRouter>
     <Menu/>
    <Routes>
      <Route path='/' element={ <Home/> }/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route  path='*' element={ <Notfound/>} />
      <Route path="/:id" element={<Dynamic/>} />
    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App