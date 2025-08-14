import React from 'react'

const items = [
  { title: 'Best Paper — IEMTRONICS 2025', links: [
    {label:'LinkedIn', url:'https://www.linkedin.com/feed/update/urn:li:activity:7321717839285927936/'},
    {label:'MSU News', url:'https://www.montclair.edu/school-of-computing/2025/05/06/research-team-win-best-paper-at-iemtronics-2025/'}
  ]},
  { title: 'Women in STEM Summit — Research Poster', links: [
    {label:'LinkedIn', url:'https://www.linkedin.com/feed/update/urn:li:activity:7308934839078912002/'}
  ]},
  { title: 'Guest Lecture — Montclair State University', links: [
    {label:'LinkedIn', url:'https://www.linkedin.com/posts/swetha-kambham-564096140_leadership-guestlecture-research-activity-7324279947777224705-lDXU/'}
  ]},
  { title: 'Dance Performance — Stage Door (Keigwin + Company)', links: [
    {label:'Company', url:'https://www.keigwinandcompany.com/'},
    {label:'Dance: Rhapsody', url:'https://www.keigwinandcompany.com/our-work/rhapsody-9br6h'},
    {label:'NJ Arts', url:'https://www.njarts.net/stage-door-at-montclair-state-a-bold-attempt-to-build-community-through-dance/'},
    {label:'Montclair Local', url:'https://montclairlocal.news/2024/05/montclair-community-comes-together-for-stage-door-by-keigwin-and-company/'}
  ]},
  { title: 'Graduate Assistantship Recognition', links: [
    {label:'LinkedIn', url:'https://www.linkedin.com/feed/update/urn:li:activity:7335714200662536192/'}
  ]}
]

export default function Research(){
  return (
    <section className="wrap">
      <div className="glass" style={{padding:'1rem'}}>
        <h2 style={{margin:'0 0 1rem'}}>Research & Awards</h2>
        <div className="grid">
          {items.map((it, idx)=>(
            <div key={idx} className="glass card">
              <h3 style={{margin:0}}>{it.title}</h3>
              <div style={{marginTop:'.6rem', display:'flex', gap:'.8rem', flexWrap:'wrap'}}>
                {it.links.map((l,i)=>(<a key={i} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
