interface NavbarProps {
  onNavigate: (page: 'login' | 'register') => void
  currentPage: 'login' | 'register'
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm px-6 py-4 flex items-center justify-between">
      <span className="text-xl font-bold text-teal-600 tracking-tight">Messaging Platform</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onNavigate('register')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            currentPage === 'register'
              ? 'bg-teal-600 text-white shadow-md shadow-teal-200'
              : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50'
          }`}
        >
          Register
        </button>
        <button
          onClick={() => onNavigate('login')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            currentPage === 'login'
              ? 'bg-teal-600 text-white shadow-md shadow-teal-200'
              : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50'
          }`}
        >
          Login
        </button>
      </div>
    </nav>
  )
}
