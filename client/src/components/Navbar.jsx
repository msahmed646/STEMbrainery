import { Atom, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar(){
  const [open,setOpen]=useState(false)
  const active = ({isActive}) => `small ${isActive?'underline':''}`
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <div style={{height:36,width:36,border:'1px solid var(--navy)',borderRadius:8,display:'grid',placeItems:'center'}}>
            <Atom size={18} color="var(--navy)"/>
          </div> STEMbrainery
        </Link>
        <div className="row">
          <NavLink to="/" className={active} end>Home</NavLink>
          <NavLink to="/services" className={active}>Services</NavLink>
          <NavLink to="/contact" className={active}>Contact</NavLink>
          <NavLink to="/signin" className="btn btn-outline small">Sign In</NavLink>
          <button onClick={()=>setOpen(!open)} aria-label="menu" style={{border:'1px solid #D0D7E2',padding:6,borderRadius:8}}>
            {open ? <X size={16} color="var(--navy)"/> : <Menu size={16} color="var(--navy)"/>}
          </button>
        </div>
      </div>
      {open && (
        <div className="container" style={{padding:'0 1rem 1rem'}}>
          <div className="card">
            <div className="grid">
              <NavLink to="/" onClick={()=>setOpen(false)} className="small">Home</NavLink>
              <NavLink to="/services" onClick={()=>setOpen(false)} className="small">Services</NavLink>
              <NavLink to="/contact" onClick={()=>setOpen(false)} className="small">Contact</NavLink>
              <NavLink to="/signin" onClick={()=>setOpen(false)} className="btn btn-outline small">Sign In</NavLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
