import React, { useState } from 'react'
import data from '../projects.json'

function Card({ p }){
  return (
    <div className="glass card">
      <h3 style={{margin:0}}>{p.title}</h3>
      <p>{p.summary}</p>
      <div className="badges">
        {p.tags.map(t => <span key={t} className="badge">{t}</span>)}
      </div>
      <div style={{marginTop:'.6rem', display:'flex', gap:'.8rem', flexWrap:'wrap'}}>
        {p.links.map((l,i)=>(<a key={i} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>))}
      </div>
    </div>
  )
}

export default function Projects(){
  const [showAll, setShowAll] = useState(false)
  const top = data.slice(0,6)
  const more = data.slice(6)

  return (
    <section className="wrap">
      <div className="glass" style={{padding:'1rem'}}>
        <h2 style={{margin:'0 0 1rem'}}>Projects</h2>
        <div className="grid">
          {(showAll ? data : top).map((p,i)=>(<Card key={i} p={p}/>))}
        </div>
        {!showAll && more.length>0 && (
          <div style={{textAlign:'center', marginTop:'1rem'}}>
            <button className="btn" onClick={()=>setShowAll(true)}>Show more projects</button>
          </div>
        )}
      </div>
    </section>
  )
}
