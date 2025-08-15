import { useState } from 'react'

export default function Contact(){
  const [status, setStatus] = useState(null)

  async function submit(e){
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const payload = Object.fromEntries(form.entries())

    // optional honeypot to reduce spam
    if (payload.website) { return setStatus('success') } // silently ignore bots

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message
        })
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      e.currentTarget.reset()
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <main className="section">
      <div className="container" style={{maxWidth:760}}>
        <h1 style={{fontSize:'36px'}}>Contact Us</h1>
        <p className="muted">Tell us about your goals. We’ll reply within 24 hours.</p>

        <form className="card" onSubmit={submit} style={{display:'grid',gap:'12px'}}>
          {/* Honeypot anti-spam field (hidden) */}
          <input type="text" name="website" tabIndex="-1" autoComplete="off" style={{position:'absolute',left:'-9999px'}} />

          <label className="small">Name
            <input name="name" required style={inputStyle} />
          </label>
          <label className="small">Email
            <input type="email" name="email" required style={inputStyle} />
          </label>
          <label className="small">Subject
            <select name="subject" style={inputStyle}>
              <option>AP Calculus</option>
              <option>AP Physics</option>
              <option>AP Chemistry</option>
              <option>Honors Biology</option>
              <option>Other</option>
            </select>
          </label>
          <label className="small">Message
            <textarea name="message" required rows="5" style={inputStyle}></textarea>
          </label>

          <button className="btn btn-primary" type="submit">Send</button>

          {status === 'success' && (
            <div className="small" style={{color:'#2E7D32'}}>Thanks! We received your message.</div>
          )}
          {status === 'error' && (
            <div className="small" style={{color:'#B00020'}}>Something went wrong. Please try again.</div>
          )}
        </form>
      </div>
    </main>
  )
}

const inputStyle = {
  width:'100%',
  padding:'10px',
  border:'1px solid var(--border)',
  borderRadius:'8px',
  outline:'none'
}
