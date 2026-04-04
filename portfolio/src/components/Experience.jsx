import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt } from "react-icons/fa";

// Import company logos
import IndianCapitalLogo from "../assets/logos/indian_capital_and_investment_cbe_ltd_logo.jpeg";

const experiences = [
  {
    title: "Full Stack Developer Intern",
    company: "Indian Capital and Investment (Coimbatore) Limited",
    duration: "December 21, 2025 – March 31, 2026",
    logo: IndianCapitalLogo,
    responsibilities: [
      "Developed and deployed scalable full-stack applications using Next.js, React.js, Node.js, and TypeScript, delivering 3+ production-ready modules.",
      "Developed secure backend APIs and implemented scalable authentication using Firebase Authentication (JWT/session-based), improving system reliability by ~30%.",
      "Optimized frontend performance and database queries (MongoDB, Firestore), reducing load time by 20–35%.",
      "Implemented serverless solutions using GCP & Firebase, lowering infrastructure overhead by ~40%.",
      "Automated workflows with Playwright and streamlined CI/CD pipelines, saving 50+ hours/month and cutting deployment time by ~60%."
    ],
  },
];

const Experience = () => {
  return (
    <motion.section
      id="experience"
      className="text-light py-20 px-6 sm:px-12 md:px-20 lg:px-36"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-12 text-center">
          Work Experience
        </h2>

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="relative group bg-secondary rounded-xl p-8 shadow-lg border border-white/5 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ boxShadow: "0 0 30px rgba(56, 249, 214, 0.15)", borderColor: "rgba(56, 249, 214, 0.3)" }}
          >
            {/* Top row: Logo + Title + Duration */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
              {/* Logo */}
              <div className="w-20 h-20 bg-white rounded-2xl shadow-md p-2 flex-shrink-0 flex items-center justify-center">
                <img
                  src={exp.logo}
                  alt={`${exp.company} Logo`}
                  className="max-w-full max-h-full object-contain mix-blend-multiply"
                />
              </div>

              {/* Title & Company */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <FaBriefcase className="text-primary text-lg" />
                  <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                </div>
                <p className="text-lg font-medium text-primary/80">{exp.company}</p>
                <div className="flex items-center gap-2 mt-1">
                  <FaCalendarAlt className="text-gray-400 text-sm" />
                  <p className="text-sm text-gray-400">{exp.duration}</p>
                </div>
              </div>
            </div>

            {/* Responsibilities */}
            <ul className="space-y-3">
              {exp.responsibilities.map((item, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0"></span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;
