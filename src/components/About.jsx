import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaRocket } from 'react-icons/fa';

const About = () => {
  const features = [
    {
      icon: <FaCode size={30} />,
      title: 'Frontend Development',
      desc: 'Building responsive UIs with React, Bootstrap & modern CSS'
    },
    {
      icon: <FaServer size={30} />,
      title: 'Backend Learning',
      desc: 'Mastering Node.js, Express for server-side development'
    },
    {
      icon: <FaDatabase size={30} />,
      title: 'Database Skills',
      desc: 'Learning SQL & MongoDB for data management'
    },
    {
      icon: <FaRocket size={30} />,
      title: 'Future Goal',
      desc: 'Becoming professional MERN stack freelancer'
    }
  ];

  return (
    <section id="about" className="py-5 section-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center display-5 fw-bold mb-3">
            About <span style={{ color: '#38bdf8' }}>Me</span>
          </h2>
          <div className="title-underline mx-auto mb-5"></div>
          
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <p className="lead" style={{ color: '#cbd5e1', lineHeight: '1.8' }}>
                I'm a <strong style={{ color: '#38bdf8' }}>BCA Graduate</strong> with a passion for 
                full-stack web development. My journey started with frontend technologies 
                like HTML, CSS, and JavaScript, and now I'm expanding into backend development 
                with Node.js and Express.
              </p>
              <p style={{ color: '#94a3b8', lineHeight: '1.8' }}>
                I believe in building applications that solve real problems. Currently, 
                I'm focused on mastering the MERN stack to become a professional freelancer 
                and build scalable applications for clients worldwide.
              </p>
              <div className="mt-4 p-3 rounded" style={{ background: 'rgba(56, 189, 248, 0.1)', borderLeft: '4px solid #38bdf8' }}>
                <p className="mb-0" style={{ color: '#38bdf8', fontStyle: 'italic' }}>
                  "Code is like humor. When you have to explain it, it's bad."
                </p>
              </div>
            </Col>
            
            <Col lg={6}>
              <Row>
                {features.map((feature, index) => (
                  <Col md={6} key={index} className="mb-4">
                    <motion.div 
                      className="feature-card p-4 rounded h-100"
                      whileHover={{ y: -10 }}
                      style={{ 
                        background: 'rgba(30, 41, 59, 0.8)',
                        border: '1px solid rgba(56, 189, 248, 0.2)'
                      }}
                    >
                      <div className="text-info mb-3">{feature.icon}</div>
                      <h5 className="text-white mb-2">{feature.title}</h5>
                      <p className="mb-0" style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{feature.desc}</p>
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

export default About;