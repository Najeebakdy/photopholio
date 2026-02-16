import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Bootstrap from './assets/component/Bootstrap'
import Project from './assets/component/Project'
import 'bootstrap-icons/font/bootstrap-icons.css';

import { Carousel, Navbar } from 'react-bootstrap'
import Fstpg from './assets/component/Fstpg'
import { Route, Routes } from 'react-router-dom'
import About from './assets/component/About'
import Service from './assets/component/Service'
import Footerr from './assets/component/Footerr'
import Contact from './assets/component/Contact'
import Gallerysingle from './assets/component/Gallerysingle'
import Galleryfst from './assets/component/Galleryfst'
import Aboutcarousel from './assets/component/Aboutcarousel'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      
      {/* <Bootstrap/> */}
      <Project/>
      <Routes>
        <Route path='/' element={<><Fstpg/><Galleryfst/></>}></Route>
        <Route path='/Gallerysingle' element={<Gallerysingle/>}></Route>
        <Route path='/About' element={<><About/> <Aboutcarousel/></>}></Route>
        <Route path='/Gallery' element={<><Galleryfst/></>}></Route>
        <Route path='/Service' element={<><Service/> <Aboutcarousel/></>}></Route>
        <Route path='/Contact' element={<><Contact/></>}></Route>
      </Routes>
       {/* <Fstpg/> */}
    
      {/* <Gallery/>  */}
      
      <Footerr/>
      {/* <Gallerysingle/>  */}
     
      {/* <Galleryfst/>
      <About/>
      <Service/>
      <Contact/> */}
      
    
      
    
    </>
  )
}

export default App
