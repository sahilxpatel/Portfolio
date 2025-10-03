import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGithub,
  FaAws,
  FaBootstrap,
  FaFigma,
  FaNodeJs,
  FaGitAlt,
  FaLinux,
  FaDatabase,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiCplusplus,
  SiMysql,
  SiCanva,
  SiSemanticuireact,
  SiPostman,
  SiLighthouse,
  SiNextdotjs,
  SiExpress,
  SiTypescript,
  SiVite,
  SiFastapi,
  SiOpenai,
  SiLeetcode,
  SiMongodb,
} from "react-icons/si";
import { MdOutlineDesignServices } from "react-icons/md";
import { motion } from "framer-motion";

const Skills = () => {
  const programmingSkills = [
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-500" />, level: 95 },
    { name: "React.js", icon: <FaReact className="text-blue-400" />, level: 90 },
    { name: "Node.js", icon: <FaNodeJs className="text-green-600" />, level: 85 },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" />, level: 80 },
    { name: "C++", icon: <SiCplusplus className="text-blue-400" />, level: 85 },
    { name: "HTML", icon: <FaHtml5 className="text-red-500" />, level: 98 },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500" />, level: 95 },
  ];

  const toolSkills = [
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" />, level: 85 },
    { name: "SQL", icon: <FaDatabase className="text-blue-500" />, level: 82 },
    { name: "Next.js", icon: <SiNextdotjs className="text-gray-300" />, level: 85 },
    { name: "Express.js", icon: <SiExpress className="text-gray-300" />, level: 88 },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" />, level: 90 },
    { name: "Git", icon: <FaGitAlt className="text-red-500" />, level: 92 },
    { name: "AWS", icon: <FaAws className="text-orange-400" />, level: 78 },
    { name: "Postman", icon: <SiPostman className="text-orange-500" />, level: 88 },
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

      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-12 text-center">
        My Skills
      </h2>

      {/* Programming Languages Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-8 text-center">
          Programming Languages & Frameworks
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programmingSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="bg-secondary p-6 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center mb-3">
                <div className="text-3xl mr-3">{skill.icon}</div>
                <h4 className="text-lg font-semibold text-light">{skill.name}</h4>
              </div>
              <div className="w-full bg-dark h-3 rounded-full">
                <motion.div
                  className="bg-primary h-3 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                ></motion.div>
              </div>
              <div className="flex justify-end mt-1">
                <span className="text-primary font-medium text-sm">{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tools Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-8 text-center">
          Tools & Technologies
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {toolSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="bg-secondary p-6 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center mb-3">
                <div className="text-3xl mr-3">{skill.icon}</div>
                <h4 className="text-lg font-semibold text-light">{skill.name}</h4>
              </div>
              <div className="w-full bg-dark h-3 rounded-full">
                <motion.div
                  className="bg-primary h-3 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                ></motion.div>
              </div>
              <div className="flex justify-end mt-1">
                <span className="text-primary font-medium text-sm">{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Skills;
