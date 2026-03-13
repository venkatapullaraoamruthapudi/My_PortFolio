import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import profileImage from '../assats/My image for Portfolio.jpeg';
import '../style.css';

const Hero = () => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  // Calculate experience dynamically from July 2024
  const calculateExperience = () => {
    const startDate = new Date(2024, 6, 1); // July 2024
    const currentDate = new Date();
    
    let years = currentDate.getFullYear() - startDate.getFullYear();
    let months = currentDate.getMonth() - startDate.getMonth();
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    if (months === 0 && currentDate.getDate() < startDate.getDate()) {
      years--;
      months = 11;
    }
    
    // Format for display in code snippet (e.g., "1.7 years")
    const totalMonths = years * 12 + months;
    const yearsDecimal = (totalMonths / 12).toFixed(1);
    return `${yearsDecimal} years`;
  };

  const experienceText = calculateExperience();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com', color: '#333' },
    { icon: FaLinkedin, url: 'https://www.linkedin.com/in/venkat-pullarao-amruthapudi-866461370/', color: '#0077b5' },
    { icon: FaEnvelope, url: 'mailto:venkatamruthapudi8790@gmail.com', color: '#ea4335' },
    { icon: FaPhone, url: 'tel:+918790687614', color: '#25d366' },
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <motion.div
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-content" variants={itemVariants}>
          <motion.p
            className="hero-greeting"
            variants={itemVariants}
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            className="hero-name"
            variants={itemVariants}
          >
            Venkata Pullarao
            <span className="gradient-text"> Amruthapudi</span>
          </motion.h1>

          <motion.h2
            className="hero-title"
            variants={itemVariants}
          >
            Full Stack Web Developer
          </motion.h2>

          <motion.p
            className="hero-description"
            variants={itemVariants}
          >
            Building scalable web applications with React.js & Node.js
            <br />
            Passionate about creating beautiful, functional, and user-friendly experiences
          </motion.p>

          <motion.div
            className="hero-buttons"
            variants={itemVariants}
          >
            <motion.a
              href="#contact"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
            <motion.a
              href="#projects"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-social"
            variants={itemVariants}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <social.icon />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image"
          variants={itemVariants}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="profile-image-container">
            <div className="profile-image-wrapper">
              <div className="profile-image-inner">
                {!imageError ? (
                  <motion.img
                    src={profileImage}
                    alt="Venkata Pullarao Amruthapudi"
                    className="profile-image"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    onError={handleImageError}
                  />
                ) : (
                  <div className="profile-placeholder">
                    <div className="code-snippet">
                      <div className="code-line">
                        <span className="code-keyword">const</span>{' '}
                        <span className="code-variable">developer</span> = {'{'}
                      </div>
                      <div className="code-line indent">
                        <span className="code-property">name</span>: <span className="code-string">'Venkata Pullarao'</span>,
                      </div>
                      <div className="code-line indent">
                        <span className="code-property">role</span>: <span className="code-string">'Full Stack Developer'</span>,
                      </div>
                      <div className="code-line indent">
                        <span className="code-property">experience</span>: <span className="code-number">'{experienceText}'</span>,
                      </div>
                      <div className="code-line indent">
                        <span className="code-property">passion</span>: <span className="code-string">'Building Amazing Apps'</span>
                      </div>
                      <div className="code-line">{'}'}</div>
                    </div>
                  </div>
                )}
              </div>
              <div className="profile-glow"></div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
