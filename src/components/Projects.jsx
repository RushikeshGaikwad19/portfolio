import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'GahuAtta Website',
      description: 'A modern React-based e-commerce frontend for fresh flour products. Features responsive design, product catalog, and smooth user experience.',
      image: '/images/gahuatta.png',
      tech: ['React', 'Bootstrap', 'CSS', 'Vercel','Render','Node,Express','mongoDb','Tailwind'],
      liveLink: 'https://gahuatta.vercel.app',
      githubLink: 'https://github.com/RushikeshGaikwad19',
      featured: true
    },
    {
      title: 'Portfolio Website',
      description: 'Modern developer portfolio built with React and Bootstrap. Features smooth animations, responsive design, and professional UI.',
      image: '/images/portfolio.png',
      tech: ['React', 'Bootstrap', 'Framer Motion', 'Vercel','CSS'],
      liveLink: '#',
      githubLink: 'https://github.com/RushikeshGaikwad19',
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-5 section-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center display-5 fw-bold mb-3">
            Featured <span style={{ color: '#38bdf8' }}>Projects</span>
          </h2>
          <div className="title-underline mx-auto mb-5"></div>
          
          <Row>
            {projects.map((project, index) => (
              <Col lg={6} key={index} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card 
                    className="project-card h-100 border-0"
                    style={{ 
                      background: 'rgba(30, 41, 59, 0.9)',
                      overflow: 'hidden'
                    }}
                  >
                    <div className="position-relative overflow-hidden" style={{ height: '250px' }}>
                      <Card.Img 
                        variant="top" 
                        src={project.image}
                        style={{ 
                          height: '100%', 
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease'
                        }}
                        className="project-image"
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/600x400/1e293b/38bdf8?text=${project.title.replace(' ', '+')}`;
                        }}
                      />
                      {project.featured && (
                        <Badge 
                          bg="info" 
                          className="position-absolute top-0 end-0 m-3"
                        >
                          Featured
                        </Badge>
                      )}
                      <div className="project-overlay d-flex align-items-center justify-content-center">
                        <Button 
                          variant="light" 
                          href={project.liveLink}
                          target="_blank"
                          className="me-2"
                        >
                          <FaExternalLinkAlt className="me-2" />
                          Live Demo
                        </Button>
                      </div>
                    </div>
                    
                    <Card.Body className="p-4">
                      <Card.Title className="text-white h4 mb-3">
                        {project.title}
                      </Card.Title>
                      <Card.Text style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                        {project.description}
                      </Card.Text>
                      
                      <div className="mb-3">
                        {project.tech.map((tech, i) => (
                          <Badge 
                            bg="secondary" 
                            className="me-2 mb-2" 
                            key={i}
                            style={{ background: 'rgba(56, 189, 248, 0.2)', color: '#38bdf8' }}
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="d-flex gap-2">
                        <Button 
                          variant="outline-info" 
                          size="sm"
                          href={project.liveLink}
                          target="_blank"
                        >
                          <FaExternalLinkAlt className="me-2" />
                          Live
                        </Button>
                        <Button 
                          variant="outline-light" 
                          size="sm"
                          href={project.githubLink}
                          target="_blank"
                        >
                          <FaGithub className="me-2" />
                          Code
                        </Button>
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

export default Projects;