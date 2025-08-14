import React from 'react'

export default function Contact(){
  return (
    <section className="wrap">
      <div className="glass" style={{padding:'1rem'}}>
        <h2 style={{margin:'0 0 1rem'}}>Contact</h2>
        <p>Email: <a href="mailto:swek1519@gmail.com">swek1519@gmail.com</a></p>
        <div style={{display:'flex', gap:'.8rem', flexWrap:'wrap'}}>
          <a href="https://github.com/Swetha-Kambham" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/swetha-kambham-564096140/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.researchgate.net/profile/Swetha-Kambham-2" target="_blank" rel="noreferrer">ResearchGate</a>
          <a href="https://scholar.google.com/citations?user=vvcSza0AAAAJ" target="_blank" rel="noreferrer">Google Scholar</a>
        </div>
      </div>
    </section>
  )
}
