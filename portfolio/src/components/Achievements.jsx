import React from "react";
import { motion } from "framer-motion";
import { FaAward, FaLaptopCode, FaUserGraduate, FaCertificate } from "react-icons/fa";

const Achievements = () => {
  const achievements = [
    {
      icon: <FaAward className="text-4xl text-primary" />,
      title: "Hackathon Winner",
      description: "1st place in Regional Web Dev Hackathon 2023, building an innovative healthcare solution in 48 hours."
    },
    {
      icon: <FaLaptopCode className="text-4xl text-primary" />,
      title: "100+ Projects Completed",
      description: "Successfully developed and deployed over 100 web development projects for various use cases."
    },
    {
      icon: <FaUserGraduate className="text-4xl text-primary" />,
      title: "Top CS Graduate",
      description: "Graduated with honors, maintaining a 3.9 GPA throughout the Computer Science program."
    },
    {
      icon: <FaCertificate className="text-4xl text-primary" />,
      title: "Certified Developer",
      description: "Earned advanced certifications in React, Node.js, and AWS cloud development."
    }
  ];

  return (
    <motion.section
      id="achievements"
      className="py-20 px-6 sm:px-12 md:px-20 lg:px-36 bg-secondary/30"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
          Achievements & Milestones
        </h2>
        <p className="text-light max-w-2xl mx-auto">
          Highlights of my journey and accomplishments in the field of web development.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            className="bg-secondary p-6 rounded-lg shadow-lg text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0px 10px 20px rgba(56, 249, 215, 0.3)"
            }}
          >
            <div className="flex justify-center mb-4">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
            <p className="text-gray-300 text-sm">{item.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div 
        className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <div className="text-center">
          <motion.div 
            className="text-4xl font-bold text-primary mb-2"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            100+
          </motion.div>
          <p className="text-light">Projects Completed</p>
        </div>
        <div className="text-center">
          <motion.div 
            className="text-4xl font-bold text-primary mb-2"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}
          >
            15+
          </motion.div>
          <p className="text-light">Satisfied Clients</p>
        </div>
        <div className="text-center">
          <motion.div 
            className="text-4xl font-bold text-primary mb-2"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            viewport={{ once: true }}
          >
            3+
          </motion.div>
          <p className="text-light">Years Experience</p>
        </div>
        <div className="text-center">
          <motion.div 
            className="text-4xl font-bold text-primary mb-2"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
          >
            5+
          </motion.div>
          <p className="text-light">Tech Certifications</p>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Achievements;
