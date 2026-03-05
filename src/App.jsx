import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavigationBar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Goals from './components/Goals';
import GitHubSection from './components/GitHubSection';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      <NavigationBar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Goals />
      <GitHubSection />
      <Contact />
      
      {/* Footer */}
      <footer className="py-4 text-center" style={{ background: '#0f172a', borderTop: '1px solid rgba(56, 189, 248, 0.2)' }}>
        <p className="mb-0" style={{ color: '#94a3b8' }}>
          © 2025 Rushikesh Gaikwad. Built with React & Bootstrap.
        </p>
      </footer>
    </div>
  );
}

export default App;