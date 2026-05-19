import React from "react";
import {
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaCloud,
  FaTools,
  FaCode,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <FaLaptopCode className="text-pink-500" />,
      skills: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "HTML", "CSS"],
    },
    {
      title: "Backend",
      icon: <FaServer className="text-green-500" />,
      skills: ["Node.js", "Express.js", "REST APIs", "Firebase Auth", "JWT", "Stripe", "Prisma ORM"],
    },
    {
      title: "Databases",
      icon: <FaDatabase className="text-yellow-500" />,
      skills: ["MongoDB", "Firestore", "SQL"],
    },
    {
      title: "Cloud & DevOps",
      icon: <FaCloud className="text-blue-400" />,
      skills: ["Firebase", "GCP", "Cloud Functions", "CI/CD", "Linux"],
    },
    {
      title: "Tools",
      icon: <FaTools className="text-orange-500" />,
      skills: ["Git", "Postman", "Playwright"],
    },
    {
      title: "Core",
      icon: <FaCode className="text-blue-500" />,
      skills: ["JavaScript", "TypeScript", "C++", "DSA", "OOP", "DBMS"],
    },
    {
      title: "AI Tools",
      icon: <FaCode className="text-purple-500" />,
      skills: ["GitHub Copilot", "OpenAI Codex", "Cursor AI", "Antigravity AI", "Claude Code"],
    },
  ];

  return (
    <motion.section
      id="skills"
      className="py-16 px-6 sm:px-12 md:px-20 lg:px-36 relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Background Animation */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-96 h-96 bg-[#38f9d6] rounded-full opacity-75 blur-3xl animate-glow top-1/4 left-1/4"></div>
        <div className="absolute w-80 h-80 bg-[#38f9d6] rounded-full opacity-75 blur-3xl animate-glow bottom-1/4 right-1/4"></div>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
          My Skills
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Full Stack Developer focused on scalable systems, cloud-native apps, and automation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            className="bg-secondary p-6 rounded-xl shadow-lg border border-white/5 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(56, 249, 214, 0.2)", borderColor: "rgba(56, 249, 214, 0.4)" }}
          >
            <div className="flex items-center mb-6">
              <div className="text-3xl mr-4">{category.icon}</div>
              <h3 className="text-xl font-semibold text-light">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 hover:border-blue-500/60 hover:bg-blue-500/10 transition-all duration-300 text-gray-300 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;
