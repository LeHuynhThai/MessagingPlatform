interface NavbarProps {
  onNavigate: (page: 'login' | 'register') => void
  currentPage: 'login' | 'register'
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm px-6 py-4 flex items-center justify-between">
      <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
        Messaging Platform
      </span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onNavigate('register')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            currentPage === 'register'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
              : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
          }`}
        >
          Register
        </button>
        <button
          onClick={() => onNavigate('login')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            currentPage === 'login'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
              : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
          }`}
        >
          Login
        </button>
      </div>
    </nav>
  )
}
