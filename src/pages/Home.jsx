import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="wrap">
      <div className="hero glass">
        <div className="hero-text">
          <h1>Full-Stack & AI Engineer who loves <span style={{color:'var(--pond)'}}>useful systems</span>, <span style={{color:'var(--leaf)'}}>nature</span>, and dance.</h1>
          <p>I build end-to-end products across web, data, and AI — from Deltek SaaS features to research projects and Raspberry Pi builds.</p>
          <div className="cta">
            <Link className="btn" to="/projects">See Projects</Link>
            <Link className="btn alt" to="/research">Research & Awards</Link>
          </div>
        </div>
        <figure className="hero-image">
          <img src="assets/stage-door.jpg" alt="Stage Door — Keigwin + Company" />
          <figcaption>Stage Door — Keigwin + Company</figcaption>
          <div className="profile-avatar"><img src="assets/profile.jpg" alt="Swetha profile" /></div>
        </figure>
      </div>
    </section>
  )
}
