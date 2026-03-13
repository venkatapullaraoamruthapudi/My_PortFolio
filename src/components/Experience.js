import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import '../style.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Jr. Application Developer',
      company: 'Maganti IT Solutions Private Limited',
      location: 'Hyderabad',
      period: 'Jul 2024 – Present',
      description: [
        'Developed scalable full-stack web applications using React.js and Node.js',
        'Built reusable responsive UI components compatible across multiple devices and browsers',
        'Designed and implemented RESTful APIs using Node.js and Express.js',
        'Managed MySQL databases and optimized queries for efficient data storage and retrieval',
        'Integrated third-party APIs for real-time data exchange and application automation',
        'Performed API testing and debugging using Postman and browser developer tools',
        'Collaborated with backend developers to ensure smooth frontend-backend communication',
        'Implemented structured component architecture for large-scale applications',
        'Used Git for version control and team collaboration',
        'Optimized API calls and improved application performance',
      ],
    },
  ];

  const achievements = [
    'Independently developed frontend for four enterprise portals used internally by the organization',
    'Successfully integrated APIs from backend systems including .NET services',
    'Improved application usability by designing responsive dashboards and monitoring tools',
    'Resolved multiple production issues through debugging frontend logic and API responses',
  ];

  return (
    <section id="experience" className="experience">
      <div className="section-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Work Experience
        </motion.h2>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-marker">
                <FaBriefcase />
              </div>
              <div className="timeline-content">
                <h3 className="experience-title">{exp.title}</h3>
                <div className="experience-meta">
                  <span className="company">
                    <FaBriefcase /> {exp.company}
                  </span>
                  <span className="location">
                    <FaMapMarkerAlt /> {exp.location}
                  </span>
                  <span className="period">
                    <FaCalendarAlt /> {exp.period}
                  </span>
                </div>
                <ul className="experience-description">
                  {exp.description.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: itemIndex * 0.1 }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="achievements-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="achievements-title">Key Achievements</h3>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="achievement-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <div className="achievement-icon">🏆</div>
                <p className="achievement-text">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
