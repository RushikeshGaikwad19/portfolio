import React from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, 
  FaNodeJs, FaDatabase, FaGitAlt, FaGithub 
} from 'react-icons/fa';
import { SiExpress, SiMongodb, SiMysql } from 'react-icons/si';

const Skills = () => {
  const frontendSkills = [
    { name: 'HTML5', icon: <FaHtml5 />, level: 90, color: '#e34c26' },
    { name: 'CSS3', icon: <FaCss3Alt />, level: 85, color: '#264de4' },
    { name: 'JavaScript', icon: <FaJs />, level: 80, color: '#f7df1e' },
    { name: 'React.js', icon: <FaReact />, level: 75, color: '#61dafb' },
    { name: 'Bootstrap', icon: <FaBootstrap />, level: 85, color: '#7952b3' },
  ];

  const backendSkills = [
    { name: 'Node.js', icon: <FaNodeJs />, level: 60, color: '#339933' },
    { name: 'Express.js', icon: <SiExpress />, level: 55, color: '#ffffff' },
    { name: 'MongoDB', icon: <SiMongodb />, level: 50, color: '#47a248' },
    { name: 'SQL', icon: <SiMysql />, level: 65, color: '#00758f' },
  ];

  const tools = [
    { name: 'Git', icon: <FaGitAlt />, color: '#f05032' },
    { name: 'GitHub', icon: <FaGithub />, color: '#ffffff' },
    { name: 'VS Code', icon: <FaDatabase />, color: '#007acc' },
  ];

  return (
    <section id="skills" className="py-5 section-darker">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center display-5 fw-bold mb-3">
            Technical <span style={{ color: '#38bdf8' }}>Skills</span>
          </h2>
          <div className="title-underline mx-auto mb-5"></div>
          
          <Row>
            {/* Frontend Skills */}
            <Col lg={6} className="mb-5">
              <h4 className="text-white mb-4 border-bottom border-info pb-2">
                Frontend Development
              </h4>
              {frontendSkills.map((skill, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="mb-4"
                >
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <div className="d-flex align-items-center">
                      <span style={{ color: skill.color, marginRight: '10px', fontSize: '1.5rem' }}>
                        {skill.icon}
                      </span>
                      <span className="text-white fw-bold">{skill.name}</span>
                    </div>
                    <span className="text-info">{skill.level}%</span>
                  </div>
                  <ProgressBar 
                    now={skill.level} 
                    variant="info"
                    style={{ 
                      height: '10px', 
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      borderRadius: '5px'
                    }}
                  />
                </motion.div>
              ))}
            </Col>
            
            {/* Backend Skills */}
            <Col lg={6} className="mb-5">
              <h4 className="text-white mb-4 border-bottom border-warning pb-2">
                Backend (Learning)
              </h4>
              {backendSkills.map((skill, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="mb-4"
                >
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <div className="d-flex align-items-center">
                      <span style={{ color: skill.color, marginRight: '10px', fontSize: '1.5rem' }}>
                        {skill.icon}
                      </span>
                      <span className="text-white fw-bold">{skill.name}</span>
                    </div>
                    <span className="text-warning">{skill.level}%</span>
                  </div>
                  <ProgressBar 
                    now={skill.level} 
                    variant="warning"
                    style={{ 
                      height: '10px', 
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      borderRadius: '5px'
                    }}
                  />
                </motion.div>
              ))}
            </Col>
          </Row>
          
          {/* Tools */}
          <div className="mt-4 text-center">
            <h5 className="text-white mb-4">Tools & Platforms</h5>
            <div className="d-flex justify-content-center flex-wrap gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  className="d-flex flex-column align-items-center"
                >
                  <div style={{ color: tool.color, fontSize: '2.5rem' }}>
                    {tool.icon}
                  </div>
                  <small className="text-muted mt-2">{tool.name}</small>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Skills;