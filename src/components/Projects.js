import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNode, FaDatabase, FaCode } from 'react-icons/fa';
import { SiDotnet } from 'react-icons/si';
import '../style.css';

const Projects = () => {
  const projects = [
    {
      title: 'HR Management System',
      period: 'Jul 2024 – Jul 2025',
      description:
        'Developed HR platform to automate employee management and internal company operations. Built responsive user interfaces, CRUD APIs, and integrated MySQL database for employee data management. Implemented Cybersecurity Learning Module for employee training.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Bootstrap', 'JavaScript'],
      icon: FaCode,
      gradient: 'gradient-1',
    },
    {
      title: 'LISCR – Liberian International Ship Corporate Registry',
      period: 'Jul 2025 – Present',
      description:
        'Working on enterprise applications supporting international ship and corporate registry systems. Debugging and resolving production issues, enhancing UI functionality, and maintaining reusable frontend components.',
      technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
      icon: FaReact,
      gradient: 'gradient-2',
    },
    {
      title: 'AI Hub Portal',
      period: 'Enterprise Project',
      description:
        'Built responsive UI using React.js for centralized AI chatbot interaction tracking. Integrated backend APIs developed using .NET services. Implemented chatbot conversation tracking and analytics dashboards.',
      technologies: ['React.js', '.NET Services', 'REST APIs'],
      icon: SiDotnet,
      gradient: 'gradient-3',
    },
    {
      title: 'HR Portal',
      period: 'Enterprise Project',
      description:
        'Developed responsive UI for employee management operations. Built organizational hierarchy flow charts to represent company structure. Implemented onboarding, offboarding, and employee directory modules.',
      technologies: ['React.js', 'JavaScript', 'CSS3'],
      icon: FaDatabase,
      gradient: 'gradient-4',
    },
    {
      title: 'Cloud Admin Portal',
      period: 'Enterprise Project',
      description:
        'Built administrative dashboards using React.js. Developed modules for DocuSign management, Redis cache monitoring, and Service Bus tracking.',
      technologies: ['React.js', 'Redis', 'Service Bus'],
      icon: FaNode,
      gradient: 'gradient-1',
    },
    {
      title: 'Mobile Insights Dashboard',
      period: 'Enterprise Project',
      description:
        'Developed dashboards to analyze mobile application performance and crashes. Designed charts and graphs to visualize application errors and analytics.',
      technologies: ['React.js', 'Data Visualization', 'Analytics'],
      icon: FaCode,
      gradient: 'gradient-2',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section id="projects" className="projects">
      <div className="section-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className={`project-card ${project.gradient}`}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                  },
                },
              }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="project-header">
                <div className="project-icon">
                  <project.icon />
                </div>
                <div className="project-meta">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-period">{project.period}</span>
                </div>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
