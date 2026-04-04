import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/images/profile.jpg";
import {
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhone,
} from "react-icons/fa";

const Hero = () => {
  const phrases = [
    "Hello, I'm Sahil Ajani",
    "Full Stack Developer",
    "Problem Solver",
    "Tech Enthusiast",
    "Web Developer"
  ];
  const typingSpeed = 100;
  const deleteSpeed = 50;
  const pauseDelay = 1500;

  const [displayedText, setDisplayedText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let timeout;
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting && currentIndex < currentPhrase.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentPhrase.substring(0, currentIndex + 1));
        setCurrentIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (!isDeleting && currentIndex === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDelay);
    } else if (isDeleting && currentIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentPhrase.substring(0, currentIndex - 1));
        setCurrentIndex((prev) => prev - 1);
      }, deleteSpeed);
    } else if (isDeleting && currentIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [currentIndex, phraseIndex, isDeleting, phrases]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="min-h-[70vh] pt-32 pb-10 flex flex-col-reverse md:flex-row items-center justify-between px-6 sm:px-12 md:px-20 lg:px-36"
      id="home"
    >
      {/* Left Section */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="flex-1 text-center md:text-left"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
          <motion.span
            className="text-primary inline-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {displayedText}
            <span className="text-primary blinking-cursor">|</span>
          </motion.span>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4"
        >
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold gradient-text">
            Building the Future of Web Development
          </h2>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-light text-base sm:text-lg md:text-xl max-w-md md:max-w-lg mx-auto md:mx-0 font-serif tracking-wide leading-relaxed"
        >
          Passionate Full Stack Developer with expertise in building scalable web applications
          and robust backend systems. Committed to creating innovative solutions that drive
          business growth and enhance user experiences. Let's build something amazing together!
        </motion.p>

        <div className="mt-10 flex flex-col items-center md:items-start space-y-4">
          {/* Social Icons */}
          <div className="flex space-x-6 justify-center md:justify-start">
            <a
              href="https://www.linkedin.com/in/sahil-ajani-b2625a24b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-primary text-3xl hover:scale-110 transition-transform duration-300" />
            </a>
            <a
              href="https://github.com/sahilxpatel"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub className="text-primary text-3xl hover:scale-110 transition-transform duration-300" />
            </a>
            <a href="mailto:sahilajani04@gmail.com" aria-label="Email">
              <FaEnvelope className="text-primary text-3xl hover:scale-110 transition-transform duration-300" />
            </a>
            <a href="tel:+918733954190" aria-label="Phone">
              <FaPhone className="text-primary text-3xl hover:scale-110 transition-transform duration-300" />
            </a>
          </div>

          {/* Resume Download */}
          <a
            href="/Ajani Sahil.pdf"
            download="Ajani Sahil.pdf"
            className="inline-flex items-center gap-2 bg-primary text-dark px-8 py-3 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-105 transform transition-all duration-300 font-semibold text-base"
          >
            <FaDownload />
            Download Resume
          </a>
        </div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="flex-1 flex justify-center items-center relative mt-8 md:mt-0"
      >
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96">
          <div className="absolute top-0 left-0 w-full h-full border-[12px] sm:border-[16px] border-primary rounded-full opacity-90 blur-lg animate-pulse"></div>
          <img
            src={profileImg}
            alt="Sahil Ajani"
            className="w-full h-full rounded-full shadow-lg border-[12px] sm:border-[16px] border-primary object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
