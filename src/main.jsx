import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Research from './pages/Research.jsx'
import Contact from './pages/Contact.jsx'
import './styles.css'

function AppLayout({ children }){
  return (
    <div>
      <header className="nav glass">
        <div className="nav-inner">
          <Link to="/" className="brand">Swetha Kambham</Link>
          <nav className="menu">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/research">Research & Awards</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="wrap foot glass">
        <p>© {new Date().getFullYear()} Swetha Kambham • Nature × Dance × Birds</p>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppLayout>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/projects" element={<Projects/>} />
        <Route path="/research" element={<Research/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </AppLayout>
  </BrowserRouter>
)
