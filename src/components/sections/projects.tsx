"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Title */}

        <motion.h2
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="text-4xl md:text-5xl font-bold"
        >
          Projects
        </motion.h2>



        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            mt-5
            text-gray-400
            max-w-2xl
          "
        >
          Some applications and solutions I built while exploring
          web development, artificial intelligence, and modern
          software engineering.
        </motion.p>




        {/* Projects */}

        <div className="mt-14 space-y-10">


          {projects.map((project, index) => (

            <motion.div

              key={project.title}

              initial={{
                opacity: 0,
                y: 50,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              viewport={{
                once: true,
              }}

              transition={{
                delay: index * 0.15,
              }}

              whileHover={{
                y: -5,
              }}

              className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                overflow-hidden
                p-5
                md:p-6

                grid
                lg:grid-cols-2
                gap-8
                items-center
              "

            >



              {/* IMAGE */}


              <div
                className="
                  relative
                  h-64
                  w-full
                  rounded-2xl
                  overflow-hidden
                  border
                  border-white/10
                  bg-black/30
                "
              >

                <Image
  src={project.image}
  alt={`${project.title} image`}
  fill
  sizes="(max-width:768px) 100vw, 500px"
  className="
    object-cover
    transition
    duration-500
    hover:scale-105
  "
/>


                {project.featured && (

                  <div

                    className="
                      absolute
                      top-4
                      left-4

                      px-4
                      py-1

                      rounded-full

                      bg-cyan-400/20

                      border
                      border-cyan-400/30

                      text-cyan-300

                      text-sm

                      backdrop-blur-md
                    "

                  >
                    ⭐ Featured Project
                  </div>

                )}


              </div>





              {/* CONTENT */}


              <div>


                <h3

                  className="
                    text-3xl
                    font-bold
                  "

                >

                  {project.title}

                </h3>




                <p

                  className="
                    mt-4
                    text-gray-400
                    leading-relaxed
                  "

                >

                  {project.description}

                </p>





                {/* Technologies */}


                <div

                  className="
                    flex
                    flex-wrap
                    gap-3
                    mt-6
                  "

                >

                  {project.technologies.map((tech) => (

                    <span

                      key={tech}

                      className="
                        px-3
                        py-1.5

                        rounded-full

                        bg-cyan-400/10

                        border
                        border-cyan-400/20

                        text-cyan-300

                        text-sm
                      "

                    >

                      {tech}

                    </span>

                  ))}


                </div>






                {/* Buttons */}


                <div

                  className="
                    flex
                    flex-wrap
                    gap-4
                    mt-8
                  "

                >



                  {project.github && (

                    <a

                      href={project.github}

                      target="_blank"

                      rel="noopener noreferrer"

                      className="
                        flex
                        items-center
                        gap-2

                        px-5
                        py-2.5

                        rounded-full

                        border
                        border-white/20

                        hover:bg-white/10

                        transition
                      "

                    >

                      <FaGithub size={18}/>

                      Code

                    </a>

                  )}






                  



                </div>


              </div>



            </motion.div>

          ))}


        </div>


      </div>


    </section>
  );
}