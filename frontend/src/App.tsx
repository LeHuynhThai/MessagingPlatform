import { useState } from 'react'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import HomePage from './pages/Home'
import './App.css'

type AuthPage = 'login' | 'register'

export default function App() {
  const [authPage, setAuthPage] = useState<AuthPage>('login')
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null)

  if (loggedInUser) {
    return <HomePage username={loggedInUser} onLogout={() => setLoggedInUser(null)} />
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40">
      <Navbar onNavigate={setAuthPage} currentPage={authPage} />
      {authPage === 'login' ? (
        <Login onNavigate={setAuthPage} onLoginSuccess={(username) => setLoggedInUser(username)} />
      ) : (
        <Register onNavigate={setAuthPage} onRegisterSuccess={(username) => setLoggedInUser(username)} />
      )}
    </div>
  )
}
