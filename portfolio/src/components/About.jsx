import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/images/profile.jpg";
import { FaCode, FaLaptopCode, FaDatabase, FaServer } from "react-icons/fa";

const About = () => {
  const aboutItems = [
    {
      icon: <FaLaptopCode className="text-primary text-3xl" />,
      title: "Frontend Development",
      description: "Building responsive, accessible interfaces with React.js, Next.js, Tailwind CSS, and Framer Motion animations optimised for performance."
    },
    {
      icon: <FaServer className="text-primary text-3xl" />,
      title: "Backend Development",
      description: "Designing secure, scalable server-side systems with Node.js, Express.js, RESTful APIs, JWT authentication, and serverless GCP/Firebase solutions."
    },
    {
      icon: <FaDatabase className="text-primary text-3xl" />,
      title: "Database Management",
      description: "Architecting and optimising schemas across PostgreSQL, MongoDB, Firestore, and SQL with Prisma ORM for efficient data handling."
    },
    {
      icon: <FaCode className="text-primary text-3xl" />,
      title: "Problem Solving",
      description: "Semi-Finalist at Flipkart Grid 7.0 and Rank 365 in TCS CodeVita Season 13 among 4 lakh participants, with strong DSA foundations in C++."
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
           Full Stack Developer with hands-on experience at Indian Capital and Investment Limited, where I shipped 3+ production-ready modules using Next.js, React.js, Node.js, and TypeScript.
          </motion.p>
          
          <motion.p 
            className="text-lg leading-relaxed mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
          Proficient in building secure, scalable web applications with PostgreSQL, MongoDB, Firebase, and cloud-native solutions on GCP. Experienced in JWT/session-based authentication, CI/CD pipelines, Playwright automation, and serverless architectures.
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
