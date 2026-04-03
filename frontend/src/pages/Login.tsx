import LoginForm from '../components/LoginForm'

interface LoginPageProps {
  onNavigate: (page: 'login' | 'register') => void
  onLoginSuccess: (username: string) => void
}

export default function Login({ onNavigate, onLoginSuccess }: LoginPageProps) {
  function handleSubmit(data: { username: string; password: string }) {
    // Placeholder: wire to real auth API
    onLoginSuccess(data.username)
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <LoginForm onSubmit={handleSubmit} onNavigateRegister={() => onNavigate('register')} />
    </div>
  )
}
