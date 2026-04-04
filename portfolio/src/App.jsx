import React from "react";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Hero from "./components/Hero";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
// import Achievements from "./components/Achievements"; // Commented out - keeping for future use
import ContactForm from "./components/ContactForm";
import ScrollToTop from "./components/ScrollToTop";
import LoadingScreen from "./components/LoadingScreen";
import ParticlesBackground from "./components/ParticlesBackground";
import { motion, AnimatePresence } from "framer-motion";

const App = () => {
  const [loading, setLoading] = React.useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onLoadComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <div className="text-light font-sans min-h-screen relative overflow-hidden bg-gradient-to-br from-dark via-secondary to-dark">
      {/* Background Animation */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Particles Background */}
        <ParticlesBackground />
        
        {/* Dynamic Light Gradient */}
        <motion.div
          className="absolute w-[600px] h-[600px] bg-gradient-to-r from-primary to-secondary opacity-30 blur-3xl"
          animate={{ x: [0, 100, -100, 0], y: [0, -50, 50, 0] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "20%", left: "10%" }}
        ></motion.div>

        <motion.div
          className="absolute w-[500px] h-[500px] bg-gradient-to-r from-secondary to-primary opacity-20 blur-2xl"
          animate={{ x: [0, -80, 80, 0], y: [0, 80, -80, 0] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: "15%", right: "20%" }}
        ></motion.div>

        {/* Rotating Rings */}
        <motion.div
          className="absolute w-[200px] h-[200px] border-4 border-primary rounded-full opacity-40"
          animate={{ rotate: [0, 360] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ top: "30%", left: "30%" }}
        ></motion.div>
        <motion.div
          className="absolute w-[150px] h-[150px] border-2 border-primary rounded-full opacity-30"
          animate={{ rotate: [360, 0] }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ bottom: "20%", right: "25%" }}
        ></motion.div>
      </div>

      {/* Page Content */}
      <Header />
      <main>
        <Hero />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <About />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Skills />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Experience />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Projects />
        </motion.div>
        {/* Achievements Section - Commented out but data preserved in Achievements.jsx */}
        {/* <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Achievements />
        </motion.div> */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div id="contact" className="py-20 px-6 sm:px-12 md:px-20 lg:px-36">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
                Get In Touch
              </h2>
              <ContactForm />
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
      )}
    </>
  );
};

export default App;
