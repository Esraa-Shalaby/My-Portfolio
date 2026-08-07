/* eslint-disable react/no-unescaped-entities */
import { motion } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  return (
    <section id="education" className="py-24 bg-black text-white ">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400 mb-3 block">
            EDUCATION & ACADEMICS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4">
            Academic Background & Courses
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Solid computer science education specializing in software engineering .
          </p>
        </div>

        {/* Education Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-zinc-900/60 border border-teal-800/80 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-start gap-10">

            {/* Left — Education */}
            <div className="md:w-1/2 text-left">

              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-zinc-800 border border-zinc-400 rounded-full text-xs font-semibold text-zinc-300 mb-4">
                Third-Year Computer Science Student
              </div>

              <h3 className="text-3xl font-extrabold font-display text-white mb-2">
                Faculty of Computer Science and Information Technology,
                Computer Science Department
              </h3>

              <p className="text-zinc-400 text-sm font-semibold mb-6">
                Bachelor's Degree in Computer Science & Artificial Intelligence
              </p>

              <p className="text-zinc-300 text-base leading-relaxed text-justify mb-4">
                Currently pursuing my Bachelor's Degree in Computer Science and
                Artificial Intelligence. Throughout my academic journey, I have
                built a strong foundation in programming, data structures, problem
                solving, software engineering, web development, and artificial
                intelligence.
              </p>

           

            </div>


            {/* Right — Professional Training */}
            <div className="md:w-1/2 text-left">

              <h4 className="text-xl font-bold text-white mb-6">
                Professional Training
              </h4>
              <p className="text-zinc-400 text-sm leading-relaxed text-justify">
                Alongside my university studies, I continuously develop my technical
                skills through professional training and hands-on experience.
              </p>

              <div className="space-y-5">

                {/* ITI */}
                <div className="border-l-2 border-emerald-400 pl-4">
                  <p className="text-emerald-400 text-sm font-semibold">
                    ITI — Back-End Development using Python & Generative AI
                  </p>

                  <p className="text-zinc-500 text-xs mt-1">
                    Currently attending
                  </p>
                </div>

                {/* NTI Web */}
                <div className="border-l-2 border-emerald-400 pl-4">
                  <p className="text-emerald-400 text-sm font-semibold">
                    NTI Summer Training — Web Designer
                  </p>

                  <p className="text-zinc-500 text-xs mt-1">
                    July 2025 – August 2025
                  </p>
                </div>

                {/* NTI Security */}
                <div className="border-l-2 border-emerald-400 pl-4">
                  <p className="text-emerald-400 text-sm font-semibold">
                    NTI (Hawawi) — Security & Ethical Hacking
                  </p>

                  <p className="text-zinc-500 text-xs mt-1">
                    July 2026 – August 2026
                  </p>
                </div>

                {/* DEPI */}
                <div className="border-l-2 border-emerald-400 pl-4">
                  <p className="text-emerald-400 text-sm font-semibold">
                    DEPI — Active Front-End & Node.js Development
                  </p>

                  <p className="text-zinc-500 text-xs mt-1">
                    November 2025 – June 2026 • 6-Month Training
                  </p>
                </div>
                  

              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
