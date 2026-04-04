import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/images/profile.jpg";
import { FaCode, FaLaptopCode, FaDatabase, FaServer } from "react-icons/fa";

const About = () => {
  const aboutItems = [
    {
      icon: <FaLaptopCode className="text-primary text-3xl" />,
      title: "Frontend Development",
      description: "Creating responsive, intuitive user interfaces using React.js, Next.js, and modern CSS frameworks."
    },
    {
      icon: <FaServer className="text-primary text-3xl" />,
      title: "Backend Development",
      description: "Building robust server-side applications with Node.js, Express, and RESTful API architecture."
    },
    {
      icon: <FaDatabase className="text-primary text-3xl" />,
      title: "Database Management",
      description: "Designing and optimizing database schemas using MongoDB and SQL."
    },
    {
      icon: <FaCode className="text-primary text-3xl" />,
      title: "Problem Solving",
      description: "Applying algorithms and data structures to solve complex problems efficiently."
    }
  ];

  return (
    <motion.section
      id="about"
      className="px-6 sm:px-12 md:px-20 lg:px-36 py-16 sm:mt-5"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <motion.h2 
        className="text-2xl sm:text-3xl font-bold text-primary mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Bio Section */}
        <motion.div
          className="lg:w-1/2 text-light p-6 bg-secondary rounded-lg shadow-lg border-l-4 border-primary"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.p 
            className="text-lg leading-relaxed mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Motivated Computer Science student with strong expertise in full-stack development, 
            machine learning, and building responsive web applications.
          </motion.p>
          
          <motion.p 
            className="text-lg leading-relaxed mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Proficient in modern web frameworks like React.js, Express.js, and backend technologies 
            including Node.js and MongoDB. Adept at leveraging data structures, algorithms, and
            cloud computing concepts to deliver secure and efficient solutions.
          </motion.p>
          
          <motion.p 
            className="text-lg leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            Collaborative and proactive, with a focus on problem-solving and communication.
            Passionate about creating applications that provide excellent user experiences
            while solving real-world problems.
          </motion.p>
        </motion.div>

        {/* Skills Grid Section */}
        <motion.div 
          className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {aboutItems.map((item, index) => (
            <motion.div 
              key={index}
              className="p-6 bg-secondary rounded-lg shadow-lg flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0px 8px 16px rgba(56, 249, 215, 0.2)"
              }}
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
              <p className="text-light text-sm">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
