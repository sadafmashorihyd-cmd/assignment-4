import React from 'react';

const Projects = () => {
  const myProjects = [
    { id: 1, title: 'Web Development', desc: 'Building modern and responsive websites using React.' },
    { id: 2, title: 'Software Engineering', desc: 'Developing robust software solutions and medical databases.' },
    { id: 3, title: 'Psychology', desc: 'Exploring the mystery of consciousness and human mind.' }
  ];

  return (
    <div id="projects" style={{ padding: '60px 20px', textAlign: 'center', background: '#1a1a1a' }}>
      <h2 style={{ color: '#646cff', marginBottom: '40px' }}>My Work & Passion</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '25px', 
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        {myProjects.map((p) => (
          <div key={p.id} style={{ 
            background: '#222', 
            padding: '30px', 
            borderRadius: '15px',
            border: '1px solid #333',
            textAlign: 'left'
          }}>
            <h3 style={{ color: '#646cff', marginTop: 0 }}>{p.title}</h3>
            <p style={{ color: '#ccc', lineHeight: '1.6' }}>{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;