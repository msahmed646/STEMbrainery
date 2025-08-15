import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <>
      {/* Referral placeholder strip */}
      <div
        className="small"
        style={{
          textAlign: 'center',
          borderBottom: '1px solid #D0D7E2',
          padding: '6px 0',
          background: '#fff'
        }}
      >
        Referral Program Placeholder — add your copy later
      </div>

      {/* Global nav */}
      <Navbar />

      {/* App routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        {/* Sign in route renders the Superadmin dashboard (handles its own auth gate) */}
        <Route path="/signin" element={<Dashboard />} />
        {/* Fallback: anything unknown routes home (or make a dedicated 404 page later) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global footer (lightweight for MVP) */}
      <footer className="footer">
        <div className="container" style={{ padding: '2rem 1rem' }}>
          <div className="xs">© {new Date().getFullYear()} STEMbrainery. All rights reserved.</div>
        </div>
      </footer>
    </>
  )
}
