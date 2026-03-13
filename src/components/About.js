import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaTools, FaRocket, FaGraduationCap } from 'react-icons/fa';
import '../style.css';

const About = () => {
  // Calculate experience dynamically from July 2024
  const calculateExperience = () => {
    const startDate = new Date(2024, 6, 1); // July 2024 (month is 0-indexed, so 6 = July)
    const currentDate = new Date();
    
    let years = currentDate.getFullYear() - startDate.getFullYear();
    let months = currentDate.getMonth() - startDate.getMonth();
    
    // Adjust if current month is before start month
    if (months < 0) {
      years--;
      months += 12;
    }
    
    // If same month but current day is before start day, adjust
    if (months === 0 && currentDate.getDate() < startDate.getDate()) {
      years--;
      months = 11;
    }
    
    if (years === 0) {
      return `${months} ${months === 1 ? 'month' : 'months'}`;
    } else if (months === 0) {
      return `${years} ${years === 1 ? 'year' : 'years'}`;
    } else {
      return `${years} ${years === 1 ? 'year' : 'years'} ${months} ${months === 1 ? 'month' : 'months'}`;
    }
  };

  const experience = calculateExperience();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      },
    },
  };

  const highlights = [
    {
      icon: FaCode,
      title: 'Frontend Development',
      description: 'Building responsive UIs with React.js, Redux, and modern CSS',
      color: '#6366f1',
    },
    {
      icon: FaDatabase,
      title: 'Backend Development',
      description: 'Creating RESTful APIs with Node.js, Express.js, and MySQL',
      color: '#ec4899',
    },
    {
      icon: FaTools,
      title: 'Tools & Practices',
      description: 'Git, Postman, Agile development, and production debugging',
      color: '#06b6d4',
    },
    {
      icon: FaRocket,
      title: 'Enterprise Solutions',
      description: 'Developing scalable applications for large organizations',
      color: '#10b981',
    },
  ];

  return (
    <section id="about" className="about">
      <div className="section-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <motion.p
              className="about-description"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              I'm a <span className="highlight">Full Stack Web Developer</span> with{' '}
              <span className="highlight">{experience}</span> of experience building
              scalable web applications using React.js and Node.js. I'm passionate about
              creating beautiful, functional, and user-friendly experiences that solve
              real-world problems.
            </motion.p>
            <motion.p
              className="about-description"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              My expertise includes developing responsive user interfaces, integrating REST
              APIs, managing MySQL databases, and building enterprise dashboards. I have
              experience debugging production issues and collaborating with
              cross-functional teams to deliver high-quality software solutions.
            </motion.p>
            <motion.p
              className="about-description"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              I'm always eager to learn new technologies and improve my skills. I follow
              modern development practices including modular component architecture,
              reusable components, and version control with Git.
            </motion.p>
          </motion.div>

          <motion.div className="about-highlights" variants={itemVariants}>
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="highlight-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <div
                  className="highlight-icon"
                  style={{ color: highlight.color }}
                >
                  <highlight.icon />
                </div>
                <h3 className="highlight-title">{highlight.title}</h3>
                <p className="highlight-description">{highlight.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="education-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="education-card">
              <div className="education-icon">
                <FaGraduationCap />
              </div>
              <div className="education-details">
                <h3 className="education-degree">
                  Bachelor of Technology (Computer Science and Engineering)
                </h3>
                <p className="education-institution">QIS College of Engineering and Technology</p>
                <p className="education-period">2021 – 2024</p>
                <p className="education-cgpa">CGPA: 7.21 / 10</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
