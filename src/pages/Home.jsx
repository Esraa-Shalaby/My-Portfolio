import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import About from '../components/About';
import Education from '../components/Education';
 
 
import Achievements from '../components/Achievements';

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Education />
      <About />
      <Projects />
      <Achievements />
      
      <Contact />
    </>
  );
}

export default Home;