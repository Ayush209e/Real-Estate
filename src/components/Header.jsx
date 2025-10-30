import React from "react";
import Navbar from "./Navbar";
import { motion } from "motion/react"

const Header = () => {
  return (
    <div
      className="min-h-screen mb-4 bg-cover bg-center flex
     items-center w-full overflow-hidden"
      style={{ backgroundImage: "url('./header_img.png')" }}
      id="Header"
    >
      <Navbar />
      <motion.div 
        animate={{
                scale: [1, 2, 2, 1, 1],
                rotate: [0, 0, 180, 180, 0],
                borderRadius: ["0%", "0%", "50%", "50%", "0%"],
            }}
            transition={{
                duration: 2,
                ease: "easeInOut",
                times: [0, 0.2, 0.5, 0.8, 1],
                repeat: Infinity,
                repeatDelay: 10,
            }}
          
         
           
      className="container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white">
        <h2 
        
                
        
        className="text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20">
          Explore Homes that Fit Your Dreams
        </h2>
        <div 
       
        
        className="space-x-6 mt-16">
          <a href="#Projects" className="border border-white px-8 py-3 rounded">
            Projects
          </a>
          <a href="#Contact" className="bg-blue-500 px-8 py-3 rounded">
            Contact Us
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Header;
