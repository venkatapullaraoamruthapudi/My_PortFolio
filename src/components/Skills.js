import React from 'react';
import { motion } from 'framer-motion';
import {
  FaReact,
  FaNode,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaGitAlt,
} from 'react-icons/fa';
import { SiRedux, SiExpress, SiMysql, SiPostman } from 'react-icons/si';
import '../style.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: FaReact, level: 90, color: '#61dafb' },
        { name: 'Redux', icon: SiRedux, level: 85, color: '#764abc' },
        { name: 'HTML5', icon: FaHtml5, level: 95, color: '#e34c26' },
        { name: 'CSS3', icon: FaCss3Alt, level: 90, color: '#264de4' },
        { name: 'JavaScript', icon: FaJs, level: 88, color: '#f7df1e' },
        { name: 'Bootstrap', icon: FaBootstrap, level: 85, color: '#7952b3' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: FaNode, level: 85, color: '#339933' },
        { name: 'Express.js', icon: SiExpress, level: 80, color: '#000000' },
        { name: 'REST APIs', icon: FaDatabase, level: 85, color: '#ff6b6b' },
        { name: 'JWT Auth', icon: FaDatabase, level: 80, color: '#4ecdc4' },
      ],
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MySQL', icon: SiMysql, level: 85, color: '#4479a1' },
        { name: 'Sequelize', icon: FaDatabase, level: 80, color: '#52b0e7' },
        { name: 'Git', icon: FaGitAlt, level: 90, color: '#f05032' },
        { name: 'Postman', icon: SiPostman, level: 85, color: '#ff6c37' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technical Skills
        </motion.h2>

        <motion.div
          className="skills-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="skill-category"
              variants={itemVariants}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-card"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: skillIndex * 0.1 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    <div
                      className="skill-icon"
                      style={{ color: skill.color }}
                    >
                      <skill.icon />
                    </div>
                    <h4 className="skill-name">{skill.name}</h4>
                    <div className="skill-bar-container">
                      <motion.div
                        className="skill-bar"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        style={{
                          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                        }}
                      />
                    </div>
                    <span className="skill-level">{skill.level}%</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
