import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';

const Education = () => {
  const education = [
    {
      level: 'BCA (Bachelor of Computer Applications)',
      institution: 'Sangamner College,Sangamner',
      board: 'Savitribai Phule Pune University',
      year: '2025',
      score: '9.3 CGPA',
      icon: <FaGraduationCap size={40} />,
      color: '#38bdf8'
    },
    {
      level: '12th (HSC)',
      institution: 'Government School',
      board: 'Maharashtra State Board',
      year: '2022',
      score: '70.17%',
      icon: <FaSchool size={40} />,
      color: '#a855f7'
    },
    {
      level: '10th (SSC)',
      institution: 'Government School',
      board: 'Maharashtra State Board',
      year: '2020',
      score: '85.40%',
      icon: <FaSchool size={40} />,
      color: '#22c55e'
    }
  ];

  return (
    <section id="education" className="py-5 section-darker">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center display-5 fw-bold mb-3">
            Academic <span style={{ color: '#38bdf8' }}>Background</span>
          </h2>
          <div className="title-underline mx-auto mb-5"></div>
          
          <Row className="justify-content-center">
            {education.map((edu, index) => (
              <Col lg={4} md={6} key={index} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <Card 
                    className="education-card h-100 text-center border-0 p-4"
                    style={{ 
                      background: 'rgba(30, 41, 59, 0.9)',
                      borderTop: `4px solid ${edu.color}`
                    }}
                  >
                    <div 
                      className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle"
                      style={{ 
                        width: '80px', 
                        height: '80px', 
                        background: `rgba(${edu.color === '#38bdf8' ? '56, 189, 248' : edu.color === '#a855f7' ? '168, 85, 247' : '34, 197, 94'}, 0.2)`,
                        color: edu.color
                      }}
                    >
                      {edu.icon}
                    </div>
                    
                    <Card.Body>
                      <h5 className="text-white fw-bold mb-2">{edu.level}</h5>
                      <p className="text-info mb-1">{edu.institution}</p>
                      <p className="text-muted small mb-2">{edu.board}</p>
                      <div className="d-flex justify-content-center gap-3 mt-3">
                        <Badge 
                          bg="dark" 
                          className="px-3 py-2"
                          style={{ border: `1px solid ${edu.color}`, color: edu.color }}
                        >
                          {edu.year}
                        </Badge>
                        <Badge 
                          bg="dark" 
                          className="px-3 py-2"
                          style={{ border: `1px solid ${edu.color}`, color: edu.color }}
                        >
                          {edu.score}
                        </Badge>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default Education;