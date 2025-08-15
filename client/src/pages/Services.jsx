import React from 'react'
import { Calculator, Atom, FlaskConical, Beaker, BookOpen, Rocket } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Services(){
  const services = [
    { icon: Calculator, title: 'AP Calculus AB/BC', desc: 'Limits, derivatives, integrals, series, FRQs.' },
    { icon: Atom, title: 'AP Physics (1/2/C)', desc: 'Kinematics, forces, E&M, waves, exam prep.' },
    { icon: FlaskConical, title: 'AP Chemistry', desc: 'Thermo, kinetics, equilibrium, acid-base.' },
    { icon: Beaker, title: 'Honors Biology', desc: 'Cells, genetics, evolution, ecology.' },
    { icon: BookOpen, title: 'Honors Algebra/Geometry', desc: 'Core skills, proofs, problem-solving.' },
    { icon: Rocket, title: 'SAT/ACT Math (opt)', desc: 'Targeted drills, timing, strategies.' }
  ]

  return (
    <main>
      <section className="section">
        <div className="container">
          <h1 style={{fontSize:'40px'}}>Subjects & Programs</h1>
          <p className="muted" style={{marginTop:6,maxWidth:680}}>
            Focused, high-impact tutoring for Honors and AP courses. Book a free consultation and we’ll recommend the right plan.
          </p>

          <div className="grid grid-3" style={{marginTop:'1rem'}}>
            {services.map((s, i) => (
              <div key={i} className="card">
                <div className="row" style={{gap:'.75rem',alignItems:'flex-start'}}>
                  <div style={{height:40,width:40,border:'1px solid var(--navy)',borderRadius:8,display:'grid',placeItems:'center'}}>
                    <s.icon size={18} color="var(--navy)" />
                  </div>
                  <div>
                    <strong style={{color:'var(--navy)'}}>{s.title}</strong>
                    <div className="small muted" style={{marginTop:4}}>{s.desc}</div>
                  </div>
                </div>
                <div className="row" style={{justifyContent:'space-between',marginTop:'12px'}}>
                  {/* Primary CTA goes to Contact */}
                  <Link className="small" to="/contact">Book Free Consult</Link>
                  <a className="small muted" href="#details">Learn more</a>
                </div>
              </div>
            ))}
          </div>

          <div className="xs" style={{marginTop:'12px'}}>
            Serving students across Florida — Palm Beach, Broward, Miami-Dade, Orange, Hillsborough — and nationwide online.
          </div>
        </div>
      </section>
    </main>
  )
}
