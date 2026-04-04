// src/components/Footer.jsx
import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/sahil-ajani-b2625a24b",
      icon: <FaLinkedin />,
      label: "LinkedIn",
    },
    {
      href: "https://github.com/sahilxpatel",
      icon: <FaGithub />,
      label: "GitHub",
    },
    {
      href: "mailto:sahilajani04@gmail.com",
      icon: <FaEnvelope />,
      label: "Email",
    },
    {
      href: "tel:+918733954190",
      icon: <FaPhone />,
      label: "Phone",
    },
  ];

  return (
    <footer
      className="bg-gradient-to-r from-dark via-secondary to-dark text-light py-12 px-6 sm:px-12 md:px-20 lg:px-36"
      id="footer"
    >
      <div className="max-w-6xl mx-auto">
        {/* Social Media Section */}
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
            Let's Connect
          </h2>
          <div className="flex space-x-8">
            {socialLinks.map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") || href.startsWith("tel:") ? undefined : "_blank"}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-primary text-3xl hover:text-white hover:scale-125 transition-all duration-300"
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="border-white/10 mb-12" />

        {/* Contact Information */}
        <div className="max-w-xl mx-auto">
          <h3 className="text-2xl font-semibold text-primary mb-6 text-center">
            Contact Info
          </h3>
          <ul className="space-y-4">
            <li className="flex items-center justify-center gap-4">
              <FaEnvelope className="text-primary text-lg" />
              <a
                href="mailto:sahilajani04@gmail.com"
                className="hover:text-primary transition-colors duration-300 text-lg"
              >
                sahilajani04@gmail.com
              </a>
            </li>
            <li className="flex items-center justify-center gap-4">
              <FaPhone className="text-primary text-lg" />
              <a
                href="tel:+918733954190"
                className="hover:text-primary transition-colors duration-300 text-lg"
              >
                +91 8733954190
              </a>
            </li>
            <li className="flex items-center justify-center gap-4">
              <FaMapMarkerAlt className="text-primary text-lg" />
              <span className="text-lg">Rajkot, Gujarat, India</span>
            </li>
          </ul>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-center text-gray-400 text-sm flex items-center justify-center gap-1">
            &copy; {new Date().getFullYear()} Sahil Ajani. Built with
            <FaHeart className="text-red-500 text-xs" />
            using React.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
