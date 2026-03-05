import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaBullseye, FaRocket, FaGlobe, FaLaptopCode } from 'react-icons/fa';

const Goals = () => {
  const goals = [
    {
      icon: <FaLaptopCode size={30} />,
      title: 'Master MERN Stack',
      desc: 'Complete proficiency in MongoDB, Express, React, and Node.js'
    },
    {
      icon: <FaGlobe size={30} />,
      title: 'Freelancing Career',
      desc: 'Build successful freelancing business on Fiverr and other platforms'
    },
    {
      icon: <FaRocket size={30} />,
      title: 'Scalable Applications',
      desc: 'Develop enterprise-level applications for global clients'
    },
    {
      icon: <FaBullseye size={30} />,
      title: 'Continuous Learning',
      desc: 'Stay updated with latest technologies and best practices'
    }
  ];

  return (
    <section className="py-5 section-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center display-5 fw-bold mb-3">
            Future <span style={{ color: '#38bdf8' }}>Goals</span>
          </h2>
          <div className="title-underline mx-auto mb-5"></div>
          
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <p className="lead" style={{ color: '#cbd5e1', lineHeight: '1.8' }}>
                My ultimate goal is to become a <strong style={{ color: '#38bdf8' }}>professional MERN Stack Developer</strong> and 
                successful freelancer. I aim to build scalable, high-performance applications 
                that solve real-world problems.
              </p>
              <p style={{ color: '#94a3b8', lineHeight: '1.8' }}>
                Currently, I'm strengthening my backend skills with Node.js and Express, 
                while actively looking for opportunities to work on challenging projects. 
                I have a Fiverr account and plan to offer full-stack development services 
                to clients worldwide.
              </p>
              <div className="mt-4 p-4 rounded" style={{ background: 'rgba(56, 189, 248, 0.1)', borderLeft: '4px solid #38bdf8' }}>
                <h5 className="text-info mb-2">2026 Target</h5>
                <p className="mb-0" style={{ color: '#cbd5e1' }}>
                  Complete MERN mastery | First freelance client | Professional developer
                </p>
              </div>
            </Col>
            
            <Col lg={6}>
              <Row>
                {goals.map((goal, index) => (
                  <Col md={6} key={index} className="mb-4">
                    <motion.div 
                      className="goal-card p-4 rounded h-100 text-center"
                      whileHover={{ scale: 1.05 }}
                      style={{ 
                        background: 'rgba(30, 41, 59, 0.8)',
                        border: '1px solid rgba(56, 189, 248, 0.2)'
                      }}
                    >
                      <div className="text-info mb-3">{goal.icon}</div>
                      <h6 className="text-white mb-2">{goal.title}</h6>
                      <p className="mb-0" style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{goal.desc}</p>
                    </motion.div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default Goals;