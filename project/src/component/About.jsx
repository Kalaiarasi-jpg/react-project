import React, { useEffect } from 'react'
import Aos from 'aos';
// import 'aos/dist/aos.css';
import aboutimg1 from '../assets/about1.webp'
import aboutimg2 from '../assets/about2.webp'

import { FaGlobeAmericas } from 'react-icons/fa'
import { RiPriceTag2Fill } from 'react-icons/ri'

const About = () => {

   useEffect(()=>{
     Aos.init({
            duration : 800,
            delay: 200,
            once :false
        });
   },[])

  return (
    <div id='about' className='flex lg:flex-row flex-col justify-between items-center 
    gap-15 lg:p-22 px-5 lg:py-22 py-20  '>
        <div className='flex flex-col justify-center items-start'>
            <img data-aos="zoom-in"  src={aboutimg1} data-aos-delay="100"
             className='rounded-md' />
            <img data-aos="zoom-in"  src={aboutimg2} data-aos-delay="200" 
            className='rounded-md border-10 border-white w-[40%] -mt-[150px] -ml-[30px] -rotate-2' />
        </div>

        <div className='flex flex-col gap-5 '>
            <h1 data-aos="zoom-in" data-aos-delay="300" 
            className='text-md text-gray-600' >About Us</h1>
           <h1 data-aos="zoom-in" data-aos-delay="400" 
            className='lg:text-5xl text-3xl font-fakhwang font-semibold text-black' >Embark on a hilarious journey with 
            our travel experts </h1>
            <p data-aos="zoom-in" data-aos-delay="500" className='text-grey-700 font-semibold '> We are passionate about helping travelers discover the world's most beautiful destinations. Our mission is to make travel simple, affordable, and unforgettable. Whether you're planning a relaxing beach vacation, an adventurous mountain trek, or a cultural city tour, we provide the best travel experiences tailored to your needs.</p>
            <p data-aos="zoom-in" data-aos-delay="500" className='text-grey-500 ' >  With carefully selected destinations, trusted travel partners, and exceptional customer support, we ensure every journey is comfortable, safe, and memorable. Let us help you create stories worth sharing and memories that last a lifetime.</p>
            <hr className='w-full border-t border-graay-300'/>
            
            <div data-aos="zoom-in" data-aos-delay="600" id="iconbox" className='w-full grid lg:grid-cols-2
            grid-cols-1 justify-between items-center lg:gap-5 gap-10'>
             <div id="left" className='flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4' >
                

             <div id='icon' className='w-[20%] flex justify-center items-center 
             bg-orange-600 hover:bg-black cursor-pointer  p-4 rounded-md '>
               <FaGlobeAmericas className='text-3xl text-white'/>
             </div>

                
                <div className='w-[80%] flex flex-col justify-center items-start gap-1' >
                    <h1 className='text-black text-xl font-medium '>Best Destination</h1>
                    <p className='text-sm text-gray-500'>  We help travelers explore amazing destinations around the world with ease. From planning your trip to booking your stay, our goal is to make every journey memorable, affordable, and stress-free.</p>

                </div>
              </div>
               <div id="right" className='flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4' >
                

             <div id='icon' className='w-[20%] flex justify-center items-center 
             bg-orange-600 hover:bg-black cursor-pointer  p-4 rounded-md '>
               <RiPriceTag2Fill className='text-3xl text-white'/>
             </div>

                
                <div className='w-[80%] flex flex-col justify-center items-start gap-1' >
                    <h1 className='text-black text-xl font-medium '>Afordable prices</h1>
                    <p className='text-sm text-gray-500'>  We help travelers explore amazing destinations around the world with ease. From planning your trip to booking your stay, our goal is to make every journey memorable, affordable, and stress-free.</p>

                </div>
              </div>
              




             </div>

            </div>
        
        </div>

   
  )
}

export default About