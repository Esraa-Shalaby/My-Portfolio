/* eslint-disable react/no-unescaped-entities */
import { motion } from 'framer-motion';
import {   FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-scroll';

import Img1 from "../assets/Khamsat.png";
import Img2 from "../assets/Nafezly.jpg";
import Img3 from "../assets/Mostaqel.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-black text-white">
      {/* DarkVeil Canvas Background */}

      {/* Background radial glow overlay */}
      <div className="container mx-auto px-16  ">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-20">

          {/* Left Side - Image */}
          {/* Right Side - Content */}
          <div className="flex-1 text-center lg:text-left">

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-display tracking-tight leading-[1.1] mb-6 text-zinc-100"
            >
          Building Real-World<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-teal-400">
                Website Solutions
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mb-10"
            >
              Hi, I'm <span className="font-semibold">Esraa Shalaby</span> — Full
              Stack Developer | React & Node.js | Problem Solving & OOP (C++, Java) |
              Learning Python.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <a
                href="https://drive.google.com/file/d/1UWPVJFMLl7uCnigaO93RmeAtoBTvF9AO/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-teal-400 transition-all duration-300 hover:scale-105"
              >
                Download CV
              </a>

              <Link
                to="contact"
                smooth={true}
                duration={500}
                className="border border-teal-400 text-teal-400 font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-teal-400 hover:text-black transition-all duration-300 cursor-pointer"
              >
                Contact Me
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex justify-center flex-wrap lg:justify-start items-center gap-6 text-zinc-400"
            >
              <a
                href="https://www.linkedin.com/in/esraa-mohamed-shalaby"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-zinc-900/80 border border-teal-400 rounded-full hover:text-blue-400 hover:border-teal-600 hover:scale-110 transition-all"
              >
                <FaLinkedin className="text-xl" />
              </a>

              <a
                href="https://github.com/Esraa-Shalaby"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-zinc-900/80 border border-teal-400 rounded-full hover:text-white hover:border-teal-600 hover:scale-110 transition-all"
              >
                <FaGithub className="text-xl" />
              </a>

          
              <a
                href="https://wa.me/201559008261"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-zinc-900/80 border border-teal-400 rounded-full hover:text-emerald-400 hover:border-teal-600 hover:scale-110 transition-all"
              >
                <FaWhatsapp className="text-xl" />
              </a>
              <a
                href="https://khamsat.com/user/esraashalaby_1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center overflow-hidden bg-zinc-900/80 border border-teal-400 rounded-full hover:border-teal-600 hover:scale-110 transition-all"
              
              >
                 <img src={Img1} alt="خمسات" />
              </a>
             
              <a
                href="https://nafezly.com/u/esraashalaby/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center overflow-hidden bg-zinc-900/80 border border-teal-400 rounded-full hover:border-teal-600 hover:scale-110 transition-all"
              
              >
                 <img src={Img2} alt="نفذلي" />
              </a>
             
              <a
                href="https://mostaql.com/u/EsraaShalaby_1"
                target="_blank"
                rel="noopener noreferrer"
                className= "w-11 h-11 flex items-center justify-center overflow-hidden bg-zinc-900/80 border border-teal-400 rounded-full hover:border-teal-600 hover:scale-110 transition-all"
              >
                 <img className="w-full h-full object-contain" src={Img3} alt="خمسات" />
              </a>
             
            
            </motion.div>

          </div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex justify-center relative"
          >
            <img
              src="/Esraa.png"
              alt="Esraa Shalaby"
              className="w-50 sm:w-96 lg:w-[450px] xl:w-[520px] object-cover rounded-full"
            />

            {/* Status Badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-2 bg-zinc-900/90 border border-zinc-800/80 px-3.5 py-1 rounded-full text-[11px] font-semibold text-zinc-300 shadow-lg backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span>AVAILABLE FOR WORK</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;