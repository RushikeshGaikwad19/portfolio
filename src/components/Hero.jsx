import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaDownload } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="hero-section min-vh-100 d-flex align-items-center">
      <Container>
        <Row className="align-items-center">
          <Col lg={7} className="order-lg-1 order-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-info fw-bold mb-3" style={{ letterSpacing: '2px' }}>
                HELLO, I'M
              </p>
              <h1 className="display-3 fw-bold text-white mb-3">
                Rushikesh Gaikwad
              </h1>
              <h2 className="h3 mb-4" style={{ color: '#94a3b8' }}>
                <span style={{ color: '#38bdf8' }}>MERN Stack</span> Developer
              </h2>
              <p className="lead mb-4" style={{ color: '#cbd5e1', maxWidth: '600px' }}>
                Passionate about building modern web applications. 
                Currently mastering Node.js, Express & databases to become 
                a professional full stack developer.
              </p>
              
              <div className="d-flex flex-wrap gap-3">
                <Button 
                  href="#projects" 
                  variant="primary" 
                  size="lg"
                  className="px-4 py-3 fw-bold"
                  style={{ 
                    background: 'linear-gradient(135deg, #38bdf8, #3b82f6)',
                    border: 'none',
                    borderRadius: '50px'
                  }}
                >
                  <FaExternalLinkAlt className="me-2" />
                  View Projects
                </Button>
                
                <Button 
                  href="#contact" 
                  variant="outline-light" 
                  size="lg"
                  className="px-4 py-3 fw-bold"
                  style={{ borderRadius: '50px', borderWidth: '2px' }}
                >
                  Contact Me
                </Button>
                
                <Button 
                  href="https://github.com/RushikeshGaikwad19" 
                  target="_blank"
                  variant="dark" 
                  size="lg"
                  className="px-4 py-3"
                  style={{ borderRadius: '50px' }}
                >
                  <FaGithub className="me-2" />
                  GitHub
                </Button>
              </div>
            </motion.div>
          </Col>
          
          <Col lg={5} className="order-lg-2 order-1 mb-5 mb-lg-0 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="position-relative"
            >
              <div className="hero-image-container">
                <div className="glow-effect"></div>
                <img 
                  src="/images/profile.jpg" 
                  alt="Rushikesh Gaikwad"
                  className="img-fluid rounded-circle"
                  style={{ 
                    width: '350px', 
                    height: '350px',
                    objectFit: 'cover',
                    border: '4px solid #38bdf8',
                    boxShadow: '0 0 40px rgba(56, 189, 248, 0.3)'
                  }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/350x350/38bdf8/ffffff?text=RG';
                  }}
                />
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;