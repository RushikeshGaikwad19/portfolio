import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaGithub, FaStar, FaCodeBranch, FaUsers } from 'react-icons/fa';

const GitHubSection = () => {
  return (
    <section className="py-5 section-darker">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <FaGithub size={60} className="text-white mb-4" />
          
          <h2 className="display-5 fw-bold mb-3">
            Check Out My <span style={{ color: '#38bdf8' }}>GitHub</span>
          </h2>
          
          <p className="lead mb-4" style={{ color: '#cbd5e1', maxWidth: '600px', margin: '0 auto' }}>
            I regularly push code and contribute to open source. Explore my repositories 
            to see my coding style, project structure, and development journey.
          </p>
          
          <div className="d-flex justify-content-center gap-4 mb-5 flex-wrap">
            <div className="text-center">
              <FaCodeBranch size={30} className="text-info mb-2" />
              <h5 className="text-white">10+ Repos</h5>
              <small className="text-muted">Projects</small>
            </div>
            <div className="text-center">
              <FaStar size={30} className="text-warning mb-2" />
              <h5 className="text-white">Active</h5>
              <small className="text-muted">Development</small>
            </div>
            <div className="text-center">
              <FaUsers size={30} className="text-success mb-2" />
              <h5 className="text-white">Open Source</h5>
              <small className="text-muted">Contributor</small>
            </div>
          </div>
          
          <Button 
            href="https://github.com/RushikeshGaikwad19"
            target="_blank"
            size="lg"
            className="px-5 py-3 fw-bold"
            style={{ 
              background: 'linear-gradient(135deg, #333, #000)',
              border: '2px solid #38bdf8',
              borderRadius: '50px',
              fontSize: '1.2rem'
            }}
          >
            <FaGithub className="me-2" size={24} />
            Visit My GitHub
          </Button>
        </motion.div>
      </Container>
    </section>
  );
};

export default GitHubSection;