import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-5 section-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center display-5 fw-bold mb-3">
            Get In <span style={{ color: '#38bdf8' }}>Touch</span>
          </h2>
          <div className="title-underline mx-auto mb-5"></div>
          
          <Row className="justify-content-center">
            <Col lg={8} className="text-center">
              <p className="lead mb-5" style={{ color: '#cbd5e1' }}>
                I'm currently looking for new opportunities. Whether you have a question 
                or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="d-flex justify-content-center flex-wrap gap-4 mb-5">
                <motion.a 
                  href="mailto:rushikeshgaikwad19@gmail.com"
                  whileHover={{ scale: 1.1 }}
                  className="contact-item p-4 rounded text-decoration-none"
                  style={{ 
                    background: 'rgba(30, 41, 59, 0.9)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    minWidth: '250px'
                  }}
                >
                  <FaEnvelope size={40} className="text-info mb-3" />
                  <h5 className="text-white">Email</h5>
                  <p className="mb-0" style={{ color: '#94a3b8' }}>rushikeshgaikwad2565@gmail.com</p>
                </motion.a>
                
                <motion.a 
                  href="https://github.com/RushikeshGaikwad19"
                  target="_blank"
                  whileHover={{ scale: 1.1 }}
                  className="contact-item p-4 rounded text-decoration-none"
                  style={{ 
                    background: 'rgba(30, 41, 59, 0.9)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    minWidth: '250px'
                  }}
                >
                  <FaGithub size={40} className="text-white mb-3" />
                  <h5 className="text-white">GitHub</h5>
                  <p className="mb-0" style={{ color: '#94a3b8' }}>@RushikeshGaikwad19</p>
                </motion.a>
              </div>
              
              <div className="p-4 rounded" style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                <FaMapMarkerAlt className="text-info mb-2" size={24} />
                <p className="mb-0" style={{ color: '#cbd5e1' }}>
                  Based in <strong style={{ color: '#38bdf8' }}>Pune, Maharashtra</strong> | Open to Remote Work
                </p>
              </div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default Contact;