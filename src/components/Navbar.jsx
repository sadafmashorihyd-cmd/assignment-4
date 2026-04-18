import React from 'react';
import { Home, Briefcase, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '15px 50px', 
      background: '#111', 
      color: 'white',
      borderBottom: '1px solid #333',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#646cff' }}>Sadaf.</div>
      <div style={{ display: 'flex', gap: '25px' }}>
        <a href="#home" style={navLinkStyle}><Home size={18} /> Home</a>
        <a href="#projects" style={navLinkStyle}><Briefcase size={18} /> Projects</a>
        <a href="#contact" style={navLinkStyle}><Mail size={18} /> Contact</a>
      </div>
    </nav>
  );
};

const navLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: 'white',
  textDecoration: 'none',
  fontSize: '0.9rem'
};

export default Navbar;