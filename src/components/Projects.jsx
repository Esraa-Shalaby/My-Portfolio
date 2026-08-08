import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
 
import img26 from "../../public/Esraa.png";

const Projects = () => {
  const projects = [
    {
      title: "Sara Portfolio",
      description: "Modern personal portfolio website for a graphic designer, showcasing her creative work, services, and visual identity through an interactive and responsive experience.",
      image: img26,
      technologies: ["Next", "Tailwind", "Framer"],
      github: "https://sara-designer.vercel.app",
      live: "https://sara-designer.vercel.app",
      underProcessing: false,
      isNew: true,}
     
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
A showcase of real projects — from Homi, a construction cost calculator, to e-commerce platforms, a blood bank management system, and interactive tools for students.          </p>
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
                        className="bg-[#181524] text-[#a78bfa] border border-[#2e264a] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full"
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
                    VISIT LIVE SITE
                  </a>

                  <div className="flex items-center gap-3">

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors"
                      title="Visit Live Site"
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
