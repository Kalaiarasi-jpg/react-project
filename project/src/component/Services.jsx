import React, { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

import service1 from '../assets/service1.webp'
import service2 from '../assets/service2.webp'
import service3 from '../assets/service3.webp'
import service4 from '../assets/service4.webp'
import service5 from '../assets/service5.webp'
import service6 from '../assets/service6.webp'
import { FaPlay } from 'react-icons/fa';


const Services = () => {
      useEffect(() => {
            AOS.init({
                duration: 800,
                delay: 200,
                once: false
            });
        }, []);
  return (
    <div id='services' className='w-full bg-gray-200 lg:px-22 px-5 lg:py-20 flex flex-col
     justify-between lg:items-center  items-start gap-5 p-6 '>
       <h1 data-aos="zoom-in" data-aos-delay="100" className='lg:text-5xl text-3xl 
       font-fahkwang font-semibold pt-5'  >  Making Every Journey Simple & Memorable</h1>
       <p data-aos="zoom-in" data-aos-delay="200" className='text-gray-500 lg:w-[60%]
       w-full lg:text-center text-left' >  We offer complete travel solutions to help you explore the world with comfort, convenience, and confidence.</p>
       <hr data-aos="zoom-in" data-aos-delay="300" className='lg:w-[7%] w-[20%] border-2  border-orange-600' />
        
       <div data-aos="zoom-in" data-aos-delay="400" id='first-row' className='w-full flex 
       lg:flex-row flex-col justify-between items-center gap-5 '  >
       <div id='left' className='lg:w-[50%] w-full flex  lg:flex-row flex-col justify-between items-center gap-5 '  >
        <div style={{backgroundImage:`url(${service1})`}} className='relative 
        bg-cover bg-center w-full h-[350px] rounded-md p-8 flex justify-center items-end ' >
        {/* gradient overlay */}
       <div className='absolute rounded-md inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10' > </div>
        {/* gradient ends */}
       <div className='relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3' >
        <div className='lg:w-[80%] w-full'>
            <h1 className='text-white text-2xl font-semibold '> Padar Island</h1>
            <p className='text-white text-lg'>Indonesia</p>
        </div>

        <div className='w-14 h-14 bg-white rounded-full flex justify-center items-center shrink-0' >
           <FaPlay className='lg:text-2xl text-xl' />
        </div>
        
        </div> 

        </div>       

        <div style={{backgroundImage:`url(${service2})`}} className='relative 
        bg-cover bg-center w-full h-[350px] rounded-md p-8 flex justify-center items-end ' >
        {/* gradient overlay */}
       <div className='absolute rounded-md inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10' > </div>
        {/* gradient ends */}
       <div className='relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3' >
        <div className='lg:w-[80%] w-full'>
            <h1 className='text-white text-2xl font-semibold '>Eiffel Tower</h1>
            <p className='text-white text-lg'>France</p>
        </div>

        <div className='w-14 h-14 bg-white rounded-full flex justify-center items-center shrink-0' >
           <FaPlay className='lg:text-2xl text-xl' />
        </div>
        </div> 
     </div>
      </div>

     <div id='right' className='lg:w-[50%] w-full'>
       <div style={{backgroundImage:`url(${service3})`}} className='relative 
        bg-cover bg-center w-full h-[350px] rounded-md p-8 flex justify-center items-end ' >
        {/* gradient overlay */}
       <div className='absolute rounded-md inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10' > </div>
        {/* gradient ends */}
       <div className='relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3' >
        <div className='lg:w-[80%] w-full'>
            <h1 className='text-white text-2xl font-semibold '>Great Wall </h1>
            <p className='text-white text-lg'>China</p>
        </div>

        <div className='w-14 h-14 bg-white rounded-full flex justify-center items-center shrink-0' >
           <FaPlay className='lg:text-2xl text-xl' />
        </div>
        </div> 
     </div>

     </div>
       
         {/* right ends here */}
      </div>

      {/* first row ends here */}

         
       <div data-aos="zoom-in" data-aos-delay="400" id='first-row' className='w-full flex 
       lg:flex-row-reverse flex-col justify-between items-center gap-5 mt-5'  >
       <div id='left' className='lg:w-[50%] w-full flex  lg:flex-row flex-col justify-between items-center gap-5 '  >
        <div style={{backgroundImage:`url(${service4})`}} className='relative 
        bg-cover bg-center w-full h-[350px] rounded-md p-8 flex justify-center items-end ' >
        {/* gradient overlay */}
       <div className='absolute rounded-md inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10' > </div>
        {/* gradient ends */}
       <div className='relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3' >
        <div className='lg:w-[80%] w-full'>
            <h1 className='text-white text-2xl font-semibold '>Marina Bay </h1>
            <p className='text-white text-lg'>Singapore</p>
        </div>

        <div className='w-14 h-14 bg-white rounded-full flex justify-center items-center shrink-0' >
           <FaPlay className='lg:text-2xl text-xl' />
        </div>
        
        </div> 

        </div>       

        <div style={{backgroundImage:`url(${service5})`}} className='relative 
        bg-cover bg-center w-full h-[350px] rounded-md p-8 flex justify-center items-end ' >
        {/* gradient overlay */}
       <div className='absolute rounded-md inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10' > </div>
        {/* gradient ends */}
       <div className='relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3' >
        <div className='lg:w-[80%] w-full'>
            <h1 className='text-white text-2xl font-semibold '>Maldives Beach</h1>
            <p className='text-white text-lg'>Maldives</p>
        </div>

        <div className='w-14 h-14 bg-white rounded-full flex justify-center items-center shrink-0' >
           <FaPlay className='lg:text-2xl text-xl' />
        </div>
        </div> 
     </div>
      </div>

     <div id='right' className='lg:w-[50%] w-full'>
       <div style={{backgroundImage:`url(${service6})`}} className='relative 
        bg-cover bg-center w-full h-[350px] rounded-md p-8 flex justify-center items-end ' >
        {/* gradient overlay */}
       <div className='absolute rounded-md inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10' > </div>
        {/* gradient ends */}
       <div className='relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3' >
        <div className='lg:w-[80%] w-full'>
            <h1 className='text-white text-2xl font-semibold '>Nachi Falls Temple</h1>
            <p className='text-white text-lg'>Japan</p>
        </div>

        <div className='w-14 h-14 bg-white rounded-full flex justify-center items-center shrink-0' >
           <FaPlay className='lg:text-2xl text-xl' />
        </div>
        </div> 
     </div>

     </div>
       
         {/* right ends here */}
      </div>




      {/* 2nd row ends */}
    </div>
  )
}

export default Services