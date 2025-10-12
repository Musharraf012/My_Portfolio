"use client"

import { motion } from "framer-motion"
import { useMobile } from "@/hooks/use-mobile"
import { Experience, formatDateRange } from "@/lib/api"

interface TimelineProps {
  experiences?: Experience[];
}

const defaultExperiences = [
  {
    id: 1,
    documentId: "default-1",
    position: "Junior Software Developer",
    companyName: "Drevol",
    startDate: "2025-04-01",
    endDate: null,
    description:
      "Building and maintaining scalable web applications using React, Redux, and TypeScript. Integrated third-party APIs, implemented state management with Redux-Saga, and optimized performance for better user experience. Collaborating closely with designers and backend teams to deliver production-ready solutions.",
    createdAt: "2025-01-01",
    updatedAt: "2025-01-01",
    publishedAt: "2025-01-01",
  },
  {
    id: 2,
    documentId: "default-2",
    position: "Software Development Intern",
    companyName: "Drevol",
    startDate: "2024-09-10",
    endDate: "2025-03-31",
    description:
      "Developed responsive websites and web apps using React, Tailwind CSS, and JavaScript. Gained hands-on experience with REST APIs, EmailJS integration, and front-end performance optimization. Contributed to live client projects under senior developer guidance.",
    createdAt: "2025-01-01",
    updatedAt: "2025-01-01",
    publishedAt: "2025-01-01",
  },
  {
    id: 3,
    documentId: "default-3",
    position: "Web Development Trainee",
    companyName: "Weltec Institute",
    startDate: "2023-09-09",
    endDate: "2024-09-24",
    description:
      "Completed intensive training in modern web technologies including HTML5, CSS3, JavaScript, and React. Worked on mini-projects to learn responsive design, UI/UX principles, and version control with Git.",
    createdAt: "2025-01-01",
    updatedAt: "2025-01-01",
    publishedAt: "2025-01-01",
  },
];

export function Timeline({ experiences = defaultExperiences }: TimelineProps) {
  const isMobile = useMobile()
  
  console.log('🎯 Timeline component received experiences:', experiences);
  console.log('📊 Number of experiences:', experiences?.length);

  return (
    <div
      className={`space-y-12 relative ${
        !isMobile
          ? "before:absolute before:inset-0 before:left-1/2 before:ml-0 before:-translate-x-px before:border-l-2 before:border-zinc-700 before:h-full before:z-0"
          : ""
      }`}
    >
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`relative z-10 flex items-center ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}
        >
          <motion.div
            className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-10" : "md:pr-10"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-6 transition-all duration-300 hover:border-purple-500/50">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl blur opacity-25 hover:opacity-100 transition duration-1000 hover:duration-200"></div>

              <div className="relative">
                <h3 className="text-xl font-bold">{experience.position}</h3>
                <div className="text-zinc-400 mb-4">
                  {experience.companyName} | {formatDateRange(experience.startDate, experience.endDate)}
                </div>
                <p className="text-zinc-300">{experience.description}</p>
              </div>
            </div>
          </motion.div>

          {!isMobile && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
              <motion.div
                className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 z-10 flex items-center justify-center"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </motion.div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
