import React, { useEffect, useState } from 'react'

import  { Link} from 'react-scroll'
import { IoCloseSharp } from 'react-icons/io5'
import { FaBars } from 'react-icons/fa'

const Navbar = () => {

    const [ menuOpen , setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)


    const menuLinks = [
      {name : 'Home', to:'home'},
      {name : 'About', to:'about'},
      {name : 'Services', to:'services'},
      {name : 'Packages', to:'packages'},
      {name : 'Contact', to:'contact'},


    ]

    useEffect(()=>{
      if(menuOpen) return ;

      const handleScroll = () =>{
        setScrolled(window.scrollY > 50)
      }

      window.addEventListener('scroll', handleScroll);
      return ()=> window.removeEventListener('scroll',handleScroll)

    },[menuOpen])

    useEffect(()=>{
      if(menuOpen){
        document.body.style.overflow = 'hidden'
         document.body.style.height = '100vh'
      }
      else{
         document.body.style.overflow = ''
         document.body.style.height = ''
      }
      return ()=>{
         document.body.style.overflow = ''
         document.body.style.height = ''
      }
    },[menuOpen])

  return (
    <div>

      <header className={`fixed top-0 left-0  z-50 w-full py-4 lg:px-[100px] px-7 transition-all duration-300
        ${menuOpen ? 'bg-black' : scrolled ? 'bg-black/70 backdrop-blur-md shadow-lg ' : 'bg-transparent' } `}>
          <div className='flex justify-between items-center '>
            <div className='text-orange-600 font-bold lg:text-4xl text-3xl '>TRAVELVISTA <span className='text-white '>.</span></div>        
             <button className='text-white text-2xl md:hidden z-[60] ' onClick={()=>setMenuOpen(true)}><FaBars  /></button>

             <nav className='hidden md:block'>
              <ul className='flex space-x-10 text-lg text-white font-poppins'>

                {menuLinks.map((link)=>(
                  <li ksy={link.to}>
                    <Link to= {link.to} smooth duration ={500} className='cursor-pointer hover:text-orange-600 transition hover:border-b-2 hover:pb-2 rounded-md '>{link.name}</Link></li>
                    
                ))

                }

              </ul>

             </nav>
          
          
          
          </div>

      </header>
       <div className={`fixed inset-0 bg-black text-white z-[55] transform transition duration-300 
       ease-out will-change-transform ${menuOpen ? 'translate-y-0' : '-translate-y-full' } 
       flex items-center justify-center overscroll-none `}>
        <IoCloseSharp className='absolute top-5 right-6 text-3xl  cursor-pointer ' onClick={()=> setMenuOpen(false)} />
          
          <ul className='flex flex-col space-y-8 text-2xl text-center font-poppins'>
            {menuLinks.map((link)=>(
               <li ksy={link.to}>
                    <Link to= {link.to} smooth duration ={500} className='cursor-pointer hover:text-orange-600 transition '>{link.name}</Link></li>
            ))

            }

          </ul>
       </div>


    </div>
  )
}

export default Navbar