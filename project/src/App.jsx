import React from 'react'
import Hero from './component/Hero'
import About from './component/About'
import Services from './component/Services'
import Cta from './component/Cta'
import Packages from './component/Packages'
import Features from './component/Features'
import Footer from './component/Footer'
import Navbar from './component/Navbar'


const App = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <About/>
        <Services />
        <Cta />
        <Packages/>
        <Features/>
        <Footer/>
 
    </div>
  )
}

export default App