import { Calculator, Atom, FlaskConical, Beaker } from 'lucide-react'
import { Link } from 'react-router-dom'

const items = [
  {Icon:Calculator, title:'AP Calculus', desc:'AB & BC — concepts, strategies.'},
  {Icon:Atom, title:'AP Physics', desc:'Mechanics, E&M, FRQs.'},
  {Icon:FlaskConical, title:'AP Chemistry', desc:'Kinetics, equilibrium, labs.'},
  {Icon:Beaker, title:'Honors Biology', desc:'Cells, genetics, ecology.'},
]

export default function HeroCards(){
  return (
    <div className="grid grid-2">
      {items.map(({Icon,title,desc},i)=>(
        <Link to="/contact" key={i} className="card" style={{transition:'border .2s'}}>
          <div className="row" style={{gap:'.75rem',alignItems:'flex-start'}}>
            <div style={{height:40,width:40,border:'1px solid var(--navy)',borderRadius:8,display:'grid',placeItems:'center'}}>
              <Icon size={18} color="var(--navy)"/>
            </div>
            <div>
              <strong style={{color:'var(--navy)'}}>{title}</strong>
              <div className="small muted" style={{marginTop:4}}>{desc}</div>
              <div className="xs" style={{marginTop:6, color:'var(--navy)'}}>Contact us →</div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
