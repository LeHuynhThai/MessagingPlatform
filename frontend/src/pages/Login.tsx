import LoginForm from '../components/LoginForm'

interface LoginPageProps {
  onNavigate: (page: 'login' | 'register') => void
}

export default function Login({ onNavigate }: LoginPageProps) {
  function handleSubmit(data: { username: string; password: string }) {
    console.log('Login submit', data)
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <LoginForm onSubmit={handleSubmit} onNavigateRegister={() => onNavigate('register')} />
    </div>
  )
}
