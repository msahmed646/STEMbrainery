import { CheckCircle2 } from 'lucide-react'
import HeroCards from '../components/HeroCards'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <main>
      <section className="hero">
        <div className="container" style={{display:'grid',gap:'2rem',gridTemplateColumns:'1.2fr 1fr'}}>
          <div>
            <h1 style={{fontSize:'44px',lineHeight:1.15}}>High School STEM Tutoring in Florida</h1>
            <p className="muted" style={{marginTop:12}}>
              Honors & AP courses, taught 1‑on‑1 and in small groups. Personalized plans, progress tracking, and parent updates.
            </p>
            <div className="row" style={{gap:'12px',marginTop:'24px'}}>
              {/* Goes to Contact */}
              <Link to="/contact" className="btn btn-primary">Book Free 15‑Minute Consult</Link>
              {/* Goes to Services */}
              <Link to="/services" className="btn btn-outline">Explore Subjects</Link>
            </div>
            <div className="grid" style={{marginTop:'16px'}}>
              <div className="row small muted"><CheckCircle2 size={16} color="#4CAF50"/> Florida‑focused, nationwide online</div>
              <div className="row small muted"><CheckCircle2 size={16} color="#4CAF50"/> Zoom / Google Meet links inside dashboard</div>
              <div className="row small muted"><CheckCircle2 size={16} color="#4CAF50"/> Automated reminders & progress notes</div>
            </div>
          </div>

          {/* Subject cards → Contact page */}
          <HeroCards/>
        </div>
      </section>

      {/* Optional: keep your Why/Testimonials/CTA sections below if you built them */}
    </main>
  )
}
