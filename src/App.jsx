import React from 'react';
import Navbar from './components/Navbar';
import Projects from './components/Projects';

function App() {
  return (
    <div style={{ 
      backgroundColor: '#1a1a1a', 
      color: 'white', 
      minHeight: '100vh', 
      fontFamily: 'sans-serif',
      scrollBehavior: 'smooth' 
    }}>
      <Navbar />
      
      {/* Hero Section */}
      <div id="home" style={{ textAlign: 'center', padding: '120px 20px' }}>
        <h1 style={{ fontSize: '3.5rem', margin: 0 }}>Hi, I'm <span style={{ color: '#646cff' }}>Sadaf</span></h1>
        <p style={{ fontSize: '1.2rem', color: '#aaa', marginTop: '10px' }}>
          Class 11 CS Student | Aspiring Scientist | Psychology Enthusiast
        </p>
        <a href="#projects">
          <button style={{ 
            marginTop: '30px', 
            padding: '12px 30px', 
            backgroundColor: '#646cff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}>View My Passion</button>
        </a>
      </div>

      <Projects />

      {/* Footer / Contact */}
      <div id="contact" style={{ padding: '80px 20px', textAlign: 'center', background: '#111' }}>
        <h2 style={{ color: '#646cff' }}>Get In Touch</h2>
        <p style={{ color: '#888' }}>Let's talk about Science, Tech, or Mind.</p>
        <p style={{ fontSize: '1.1rem' }}>sadaf@example.com</p>
      </div>

      <footer style={{ padding: '20px', textAlign: 'center', color: '#444', fontSize: '0.8rem' }}>
        © 2026 Sadaf | All Rights Reserved
      </footer>
    </div>
  );
}

export default App;