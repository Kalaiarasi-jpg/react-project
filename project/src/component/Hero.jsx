import React, { useEffect } from 'react';
import heroimg from "../assets/hero.webp";

import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {

    useEffect(() => {
        AOS.init({
            duration: 800,
            delay: 200,
            once: false
        });
    }, []);

    return (
        <div id='home' className='relative w-full lg:h-screen py-30 h-auto  bg-cover bg-center z-20  '  style = {{backgroundImage:`url(${heroimg})`}}>
            <div className='absolute inset-0 bg-black/40'></div>
             <div className='w-full relative  z-10 flex flex-col justify-center items-center h-full gap-6 text-white px-6 ' >
             <h1 data-aos="zoom-in " data-aos-delay="100" className='lg:text-7xl text-4xl capitalize text-center font-fakhwang font-bold '> Explore every beautiful <br />destination </h1>
             <p data-aos="zoom-in" data-aos-delay="200" className='text-lg text-center lg:w-[50%] w-full'>  Discover breathtaking destinations, book unforgettable trips, and create memories that last a lifetime. Find the perfect getaway with the best deals on flights, hotels, and holiday packages.</p>
             <button data-aos="zoom-in" data-aos-delay="300"  className='bg-orange-600 rounded hover:bg-black  hover:text-white px-8 py-3 font-semibold capitalize cursor-pointer'>Book now</button> 
            
            </div>
        </div>
     
    );
}

export default Hero;