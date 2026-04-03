import { useState } from 'react'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import './App.css'

type Page = 'login' | 'register'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login')

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      {currentPage === 'login' ? (
        <Login onNavigate={setCurrentPage} />
      ) : (
        <Register onNavigate={setCurrentPage} />
      )}
    </div>
  )
}
