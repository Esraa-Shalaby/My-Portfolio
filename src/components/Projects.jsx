import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import img1 from "../assets/Screenshot 2026-08-08 141928.png";
import img2 from "../assets/Screenshot 2026-08-08 142504.png";
import img3 from "../assets/Screenshot 2026-08-08 142827.png";
import img4 from "../assets/Screenshot 2026-08-08 143442.png";
import img5 from "../assets/Screenshot 2026-08-08 143914.png";

const Projects = () => {
  const projects = [
    {
      title: "Caviler — Game Studio Landing Page",
      description: "A modern, animated landing page for a fictional game studio, built with HTML, CSS, and vanilla JavaScript.",
      image: img1,
      technologies: ["Html", "Css", "JavaScript", "Figma"],
      github: "https://github.com/Esraa-Shalaby/Caviler.git",
      live: "https://caviler.vercel.app/",
      underProcessing: false,
      isNew: false,
    },
    {
      title: "Analog Clock",
      description: "A real-time analog clock built with HTML, CSS, and vanilla JavaScript — hour, minute, and second hands move smoothly based on the user's actual system time.",
      image: img2,
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Esraa-Shalaby/analog-clock.git",
      live: "https://analog-clock-neon-mu.vercel.app/",
      underProcessing: false,
      isNew: false,
    },
    {
      title: " Homi",
      description: "Homi is a comprehensive web application featuring robust authentication, product/plan management, e-commerce functionalities, and a fully-featured Admin panel.",
      image: img3,
      technologies: ["Vite", "Tailwind", "Gsap", "SUPABASE", "POSTGRESQL"],
      github: "https://github.com/Esraa-Shalaby/Homi",
      live: "https://hommi-app.vercel.app/",
      underProcessing: false,
      isNew: false,
    },
    {
      title: "Blood Bank System",
      description: "A web-based system to manage blood donations, search for blood types, and track blood stock availability.",
      image: img4,
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Esraa-Shalaby/Blood-Bank-System",
      live: "https://blood-bank-system-lilac.vercel.app/",
      underProcessing: false,
      isNew: false,
    },
    {
      title: "My-Portfolio",
      description: " A personal portfolio website built with React and Tailwind CSS, showcasing my projects, skills, and journey as a frontend developer through a clean, responsive, one-page design.",
      image: img5,
      technologies: ["React", "Tailwind", "Framer Motion"],
      github: "https://github.com/Esraa-Shalaby/My-Portfolio",
      live: "https://my-portfolio-seven-tau-kj8yrqeksk.vercel.app/",
      underProcessing: false,
      isNew: false,
    },
  ];

  const [visibleProjects, setVisibleProjects] = useState(6);

  const handleLoadMore = () => {
    setVisibleProjects((prev) => Math.min(prev + 6, projects.length));
  };

  return (
    <section id="projects" className=" bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header matching reference UI */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-3 block">
            WORKS & PROJECTS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4">
            Some of the projects I've worked on
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            A showcase of real projects — from Homi, a construction cost calculator, to e-commerce platforms, a blood bank management system, and interactive tools for students.
          </p>
        </div>

        {/* 3-Column Projects Grid matching reference card design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(0, visibleProjects).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="bg-[#0e0e0e] border border-zinc-800/80 rounded-[15px] overflow-hidden flex flex-col justify-between hover:border-zinc-700/80 transition-all duration-300 group shadow-2xl"
            >
              <div>
                {/* Full-width Image Header */}
                <div className="relative w-full h-64  overflow-hidden bg-black">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                    {project.isVideo ? (
                      <video
                        src={project.image}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    )}
                  </a>

                  {/* Badge */}
                  {project.isNew && (
                    <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-[#eab308] border border-[#eab308]/40 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                      NEW
                    </span>
                  )}
                  {project.underProcessing && (
                    <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-rose-400 border border-rose-500/40 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                      IN PROGRESS
                    </span>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-2xl font-bold font-display text-white mb-3 tracking-tight group-hover:text-zinc-100 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>

                  {/* Tech Pills (Dark Purple Tinted) */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-[#78e2d491] text-[#8bfaf3] border border-[#264a3e] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Actions Line */}
              <div className="px-6 sm:px-7 pb-6 pt-0 mt-auto">
                <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
                  >
                    Live Demo
                  </a>

                  <div className="flex items-center gap-3">
                    {/* GitHub Link */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-white transition-colors"
                        title="View on GitHub"
                      >
                        <FaGithub className="text-base" />
                      </a>
                    )}

                    {/* Live Demo Link */}
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors"
                      title="Live Demo"
                    >
                      <FaExternalLinkAlt className="text-sm" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
      </div>
    </section>
  );
};

export default Projects;