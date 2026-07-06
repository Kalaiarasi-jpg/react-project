import React from 'react'


import {IoMail} from 'react-icons/io5'
import { FaPhoneAlt } from 'react-icons/fa'
import {AiFillInstagram} from 'react-icons/ai'
import { FaTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa'



const Footer = () => {
  return (
    <div id='contact' className='w-full bg-black lg:px-22 px-5 py-10 flex flex-col 
    justify-center items-centr gap-12' >

        <div id='top' className='bg-[#046e8f] w-full lg:px-10 p-6 rounded-md flex lg:flex-row flex-col justify-between items-start -mt-[120px] '>
             <div className='lg:w-[70%] w-full flex flex-col justify-between items-start gap-5'>
                <h1 className='text-3xl  font-fakhwang font-semibold text-white text-left lg:w-[60%]  w-full'>Creating unforggettable journeys, one adventure at a time</h1>
                 <hr className='lg:w-[10%] w-[20%] border-2 border-orange-600' />
                 
             </div>
             <div className='lg:w-[30%] w-full flex flex-col  justify-between items-start gap-5'>
                <h1 className='text-white text-xl '>Subscribe our NewsLetter</h1>
                <div className='flex lg:flex-row flex-col gap-3 w-full '>
                    <input type="text" placeholder='Enter your email'  className='bg-white p-5 
                    rounded-md text-black '/>
                    <button  className='bg-orange-600 text-white p-3 rounded-md '>Subscribe now </button>

                </div>
             </div>
        </div>
       <div  id='mid' className='text-white w-full flex flex-col  lg:flex-row justify-between items-start gap-10 '>
        <div className='lg:w-[40%] w-full'>
            <h1 className='text-3xl font-fakhwang  font-semibold'>TravelVista</h1>
            <p className='mt-5'>Explore the world with confidence. We provide unforgettable travel experiences, affordable packages, and exceptional customer service to make every journey memorable.</p>
            <div className='flex flex-col  justify-between items-start gap-2 mt-5'>
               <div className='flex justify-start items-center gap-2'> <IoMail className='text-orange-600 text-xl'/><p>travelVista@gmail.com</p></div> 
                    <div className='flex justify-start items-center gap-2'> <FaPhoneAlt className='text-orange-600 text-xl'/><p>+91 89086 78886</p></div> 
            </div>
       
       
        </div>

          {/* 2nd box */}
          <div className='lg:w-[20%] w-full'>
            <h1 className='text-xl font-medium font-fakhwang'>Quick  Links</h1>
            <ul className='flex flex-col justify-between items-start gap-3 mt-5'>
                <li className='text-gray-300'>Home</li>
                 <li className='text-gray-300'>About </li>
                <li className='text-gray-300'>Services</li>
                <li className='text-gray-300'>Features</li>
                   <li className='text-gray-300'>Contact</li>
                 <li className='text-gray-300'></li>

            </ul>
          </div>

          <div className='lg:w-[20%] w-full'>
            <h1 className='text-xl font-medium font-fakhwang'>Quick  Links</h1>
            <ul className='flex flex-col justify-between items-start gap-3 mt-5'>
                <li className='text-gray-300'>Home</li>
                 <li className='text-gray-300'>About </li>
                <li className='text-gray-300'>Services</li>
                <li className='text-gray-300'>Features</li>
                   <li className='text-gray-300'>Contact</li>
                 <li className='text-gray-300'></li>

            </ul>
          </div>

          <div className='lg:w-[20%] w-full'>
            <h1 className='text-xl font-medium font-fakhwang'>Follow Us</h1>
            <ul className='flex flex-col justify-between items-start gap-3 mt-5'>
                <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex
                 justify-between items-center gap-2'><FaFacebook className='text-orange-600
                  text-xl'/>FaceBook</li>
                 <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex
                 justify-between items-center gap-2'><AiFillInstagram className='text-orange-600
                  text-xl'/>Instagram</li>
                 <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex
                 justify-between items-center gap-2'><FaLinkedin className='text-orange-600
                  text-xl'/>LinkedIn</li>
                 <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex
                 justify-between items-center gap-2'><FaTwitter className='text-orange-600
                  text-xl'/>Twitter</li>

                
            </ul>
          </div>
       </div>
        <hr  className='w-full border-1 border-gray-800' />
        <div id='last' className='flex justify-between items-center gap-2 '>

            <p className='text-gray-300 text-center '>Copyright 2026, TravelVista, All Rights Reserved</p>
        </div>


    </div>
  )
}

export default Footer