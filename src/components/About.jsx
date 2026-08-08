/* eslint-disable react/no-unescaped-entities */
import { motion } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FaLaptopCode, FaMobileAlt, FaDatabase, FaCogs } from "react-icons/fa";

const About = () => {
  const services = [
    {
      icon: <FaLaptopCode className="text-2xl text-white" />,
      title: "Full Stack Web Development",
      description: "Building responsive, modern web applications using React, Next.js, Node.js, and MongoDB with clean architecture and fast load times."
    },
    {
      icon: <FaDatabase className="text-2xl text-white" />,
      title: "Backend & Database Solutions",
      description: "Developing RESTful APIs, authentication systems, database schemas, and server-side logic tailored to business requirements."
    },
    {
      icon: <FaCogs className="text-2xl text-white" />,
      title: "Custom Web Applications & CMS",
      description: "Delivering customized e-commerce stores, admin dashboards, content management systems, and business platforms."
    }
    , {
      icon: <FaMobileAlt className="text-2xl text-white" />,
      title: "Frontend & Responsive UI",
      description: "Crafting pixel-perfect, highly responsive interfaces using Tailwind CSS, Framer Motion, and modern UI/UX design principles."
    }
  ];

  return (
    <section id="about" className="py-14 bg-black text-white relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header matching reference design */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-300 mb-3 block">
            SERVICES & ABOUT ME
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-6">
            Building digital products that grow your business
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">

            From responsive websites to full-stack applications, I build fast, user-friendly digital solutions with attention to detail.
          </p>
        </div>

        {/* 2x2 Services Grid (Matching reference picture layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-8 hover:border-teal-400 hover:translate-y-14 cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700/60 flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-teal-400 mb-3 font-display">
                {service.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

 
      </div>
    </section>
  );
};

export default About;
