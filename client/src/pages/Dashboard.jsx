import { useEffect, useState } from 'react'

export default function Dashboard(){
  const [messages, setMessages] = useState([])
  const token = localStorage.getItem('ADMIN_TOKEN') || ''

  useEffect(() => {
    if (!token) return
    ;(async () => {
      try {
        const res = await fetch('/api/messages', { headers: { 'x-admin-secret': token } })
        if (res.ok) {
          setMessages(await res.json())
        } else if (res.status === 401) {
          // token invalid
          localStorage.removeItem('ADMIN_TOKEN')
          location.reload()
        }
      } catch (e) {
        console.error(e)
      }
    })()
  }, [token])

  if (!token) {
    return (
      <main className="section">
        <div className="container" style={{maxWidth:420}}>
          <h1 style={{fontSize:'28px'}}>Superadmin Sign In</h1>
          <SignIn/>
        </div>
      </main>
    )
  }

  return (
    <main className="section">
      <div className="container">
        <h1 style={{fontSize:'32px'}}>Superadmin Dashboard</h1>
        <p className="muted">Contact messages</p>

        <div className="grid" style={{marginTop:'1rem'}}>
          {messages.map((m, i) => (
            <div key={i} className="card">
              <strong>{m.name} &lt;{m.email}&gt;</strong>
              <div className="xs" style={{margin:'4px 0'}}>
                Subject: {m.subject || '—'} • {new Date(m.createdAt).toLocaleString()}
              </div>
              <div className="small">{m.message}</div>
            </div>
          ))}
          {messages.length === 0 && (
            <div className="xs muted">No messages yet.</div>
          )}
        </div>
      </div>
    </main>
  )
}

function SignIn(){
  async function onSubmit(e){
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const pass = form.get('password')

    try{
      const res = await fetch('/api/signin', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ password: pass })
      })
      if(!res.ok) throw new Error('Invalid')
      const { token } = await res.json()
      localStorage.setItem('ADMIN_TOKEN', token)
      location.replace('/signin') // reload dashboard
    }catch(e){
      alert('Invalid password')
    }
  }

  return (
    <form onSubmit={onSubmit} className="card" style={{display:'grid',gap:'12px'}}>
      <label className="small">Password
        <input name="password" type="password" required style={inputStyle}/>
      </label>
      <button className="btn btn-primary" type="submit">Sign In</button>
    </form>
  )
}

const inputStyle = {
  width:'100%',
  padding:'10px',
  border:'1px solid var(--border)',
  borderRadius:'8px'
}
