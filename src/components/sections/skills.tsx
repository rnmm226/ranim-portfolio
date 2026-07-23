"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Brain,
  Wrench,
  Server,
} from "lucide-react";

const skills = [
  {
    title: "Programming Languages",
    icon: Code2,
    items: [
      "Java",
      "Python",
      "C",
      "JavaScript",
      "PHP",
      "SQL",
      "PL/SQL",
    ],
  },

  {
    title: "Web Development",
    icon: Server,
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Laravel",
      "JEE",
    ],
  },

  {
    title: "AI & Machine Learning",
    icon: Brain,
    items: [
      "Machine Learning",
      "Decision Trees",
      "Classification",
      "RAG",
      "LLM Integration",
      "Embeddings",
    ],
  },

  {
    title: "Databases",
    icon: Database,
    items: [
      "MySQL",
      "Oracle",
      "PostgreSQL",
      "XAMPP",
      "Prisma",
    ],
  },

  {
    title: "Tools",
    icon: Wrench,
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Cisco Packet Tracer",
      "Unity",
      "Photoshop",
    ],
  },

  {
    title: "Learning",
    icon: Code2,
    items: [
      "Spring Boot",
      "Microservices",
      "Cloud Technologies",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-32 px-6"
    >
      <div className="max-w-6xl mx-auto">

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
          className="text-4xl md:text-5xl font-bold"
        >
          Skills
        </motion.h2>


        <p
          className="
            mt-5
            text-gray-400
            max-w-2xl
          "
        >
          Technologies I use to build modern,
          scalable applications and AI-powered solutions.
        </p>


        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
            mt-12
          "
        >

          {skills.map((category, index) => {

            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  delay: index * 0.1,
                }}

                whileHover={{
                  y: -8,
                }}

                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-7
                  hover:border-cyan-400/40
                  transition
                "
              >

                <div
                  className="
                    flex
                    items-center
                    gap-4
                  "
                >

                  <div
                    className="
                      p-3
                      rounded-xl
                      bg-cyan-400/10
                    "
                  >
                    <Icon
                      size={28}
                      className="text-cyan-400"
                    />
                  </div>


                  <h3
                    className="
                      text-xl
                      font-semibold
                    "
                  >
                    {category.title}
                  </h3>

                </div>


                <div
                  className="
                    flex
                    flex-wrap
                    gap-3
                    mt-7
                  "
                >

                  {category.items.map((skill) => (

                    <span
                      key={skill}
                      className="
                        px-3
                        py-1.5
                        rounded-full
                        text-sm
                        bg-white/5
                        border
                        border-white/10
                        text-gray-300
                        hover:text-white
                        hover:border-cyan-400/50
                        transition
                      "
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}