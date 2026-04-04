import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import HomePage from './pages/Home'
import './App.css'

type AuthPage = 'login' | 'register'

export default function App() {
  const [authPage, setAuthPage] = useState<AuthPage>('login')
  const { user, logout } = useAuth()

  if (user) {
    return <HomePage username={user.displayName ?? user.username} onLogout={logout} />
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-teal-50/30 to-teal-50/40">
      <Navbar onNavigate={setAuthPage} currentPage={authPage} />
      {authPage === 'login' ? (
        <Login onNavigate={setAuthPage} />
      ) : (
        <Register onNavigate={setAuthPage} />
      )}
    </div>
  )
}

