import React, { useState } from "react";
import { motion } from "framer-motion";
import ecommerceImg from "../assets/images/e-commerce.jpg";
import musicPlayerImg from "../assets/images/music-player.webp";
import chatbotImg from "../assets/images/chatbot.jpg";
import ProjectModal from "./ProjectModal";
import Autism from "../assets/images/Autism.png";
import pricetrackerImg from "../assets/images/pricetrackerImg.png";
import studyNotionImg from "../assets/images/studyNotionImg.png";
import Horizon from "../assets/images/Horizon.png";
import proxyImg from "../assets/images/proxy.png";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";

const Projects = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProject, setModalProject] = useState(null);
  const [filter, setFilter] = useState("all");

  const handleProjectClick = (projectKey) => {
    setModalProject(projectKey);
    setIsModalOpen(true);
  };

  const projects = [
    {
      title: "Interactive Autism Trait Assessment Platform",
      description:
        "This platform is a web-based tool designed to provide a preliminary assessment of autism spectrum traits through a series of interactive games and a questionnaire.",
      image: Autism,
      link: "https://github.com/sahilxpatel/Interactive-Autism-Trait-Assessment-Platform",
      tech: [
        "React",
        "Vite",
        "TypeScript",
        "Tailwind CSS",
        "Firebase",
        "Framer Motion",
        "Flask",
        "Python",
        "OpenCV",
      ],
      featured: true
    },
    {
      title: "Horizon",
      description:
        "MERN web application for tour operators to manage and organize tours. It offers features such as tour package creation, itinerary customization, and pricing management. Customers can search for and book tours based on their preferences.",
      image: Horizon,
      link: "https://github.com/sahilxpatel/Horizon",
      tech: ["Express", "Mongoose", "MongoDB", "Render", "Postman"],
    },
    {
      title: "StudyNotion , Ed-tech Platform",
      description:
        "StudyNotion is a fully functional ed-tech platform that enables users to create, consume, and rate educational content. The platform is built using the MERN stack, which includes ReactJS, NodeJS, MongoDB, and ExpressJS.",
      image: studyNotionImg,
      modalKey: "studyNotionApp",
      tech: ["Node.js", "JavaScript", "MongoDB", "Tailwind CSS"],
    }
  ];

  const modalData = {
    studyNotionApp: {
      codeUrl: "https://github.com/sahilxpatel/StudyNotion---Ed-tech-Platform",
      liveUrl: "https://study-notion-ed-tech-platform-amber.vercel.app/",
    },
  };

  // Filter projects
  const filteredProjects = filter === "all" 
    ? projects 
    : filter === "featured" 
      ? projects.filter(p => p.featured) 
      : projects.filter(p => !p.featured);

  const featuredProjects = projects.filter(p => p.featured);
  const regularProjects = projects.filter(p => !p.featured);

  return (
    <motion.section
      id="projects"
      className="py-20 px-6 sm:px-12 md:px-20 lg:px-36"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <motion.h2 
        className="text-2xl sm:text-3xl font-bold text-primary mb-4 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h2>

      <motion.p
        className="text-light text-center max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        Here are some of my recent projects that showcase my skills and expertise in web development.
      </motion.p>

      {/* Project Filter */}
      <motion.div 
        className="flex justify-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <div className="flex space-x-4 bg-secondary p-2 rounded-lg">
          <button 
            className={`px-4 py-2 rounded-md transition-all ${filter === 'all' ? 'bg-primary text-dark font-medium' : 'text-light hover:bg-dark/50'}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`px-4 py-2 rounded-md transition-all ${filter === 'featured' ? 'bg-primary text-dark font-medium' : 'text-light hover:bg-dark/50'}`}
            onClick={() => setFilter('featured')}
          >
            Featured
          </button>
          <button 
            className={`px-4 py-2 rounded-md transition-all ${filter === 'other' ? 'bg-primary text-dark font-medium' : 'text-light hover:bg-dark/50'}`}
            onClick={() => setFilter('other')}
          >
            Other
          </button>
        </div>
      </motion.div>

      {/* Featured Projects Section - Only show when filter is 'all' or 'featured' */}
      {(filter === 'all' || filter === 'featured') && featuredProjects.length > 0 && (
        <>
          <motion.h3 
            className="text-xl text-primary font-semibold mb-8 flex items-center justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <FaStar className="mr-2 text-yellow-400" /> Featured Projects
          </motion.h3>
          
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {featuredProjects.map((project, index) => (
              <motion.div
                key={`featured-${index}`}
                className="p-6 bg-secondary rounded-lg shadow-lg overflow-hidden"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 8px 16px rgba(56, 249, 215, 0.5)",
                }}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative overflow-hidden rounded-lg mb-6 h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover rounded-lg transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-primary text-dark px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <FaStar className="mr-1" /> Featured
                  </div>
                </div>
                
                <h3 className="text-2xl font-semibold text-light mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 line-clamp-3">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech?.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300 text-gray-300 hover:text-white"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  {project.modalKey ? (
                    <button
                      onClick={() => handleProjectClick(project.modalKey)}
                      className="flex items-center gap-2 bg-primary/90 hover:bg-primary text-dark px-4 py-2 rounded-md transition-all font-medium"
                    >
                      <FaExternalLinkAlt /> View Project
                    </button>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-primary/90 hover:bg-primary text-dark px-4 py-2 rounded-md transition-all font-medium"
                    >
                      <FaGithub /> View Project
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </>
      )}

      {/* Regular Projects - Always show unless filter is 'featured' */}
      {(filter === 'all' || filter === 'other') && regularProjects.length > 0 && (
        <>
          {filter === 'all' && (
            <motion.h3 
              className="text-xl text-primary font-semibold mb-8 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Other Projects
            </motion.h3>
          )}
          
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {regularProjects.map((project, index) => (
              <motion.div
                key={`regular-${index}`}
                className="p-6 bg-secondary rounded-lg shadow-lg cursor-pointer"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 8px 16px rgba(56, 249, 215, 0.5)",
                }}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-light mb-2">
                  {project.title}
                </h3>
                <p className="text-lg text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech?.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300 text-gray-300 hover:text-white"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {project.modalKey ? (
                  <button
                    onClick={() => handleProjectClick(project.modalKey)}
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    <FaExternalLinkAlt className="text-sm" /> View Project
                  </button>
                ) : (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    <FaGithub className="text-sm" /> View on GitHub
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>
        </>
      )}

      {/* Modal */}
      {modalProject && (
        <ProjectModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          codeUrl={modalData[modalProject]?.codeUrl}
          liveUrl={modalData[modalProject]?.liveUrl}
        />
      )}
    </motion.section>
  );
};

export default Projects;
