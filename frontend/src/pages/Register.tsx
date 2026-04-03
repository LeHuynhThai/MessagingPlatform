import RegisterForm from '../components/RegisterForm'

interface RegisterPageProps {
  onNavigate: (page: 'login' | 'register') => void
  onRegisterSuccess: (username: string) => void
}

export default function Register({ onNavigate, onRegisterSuccess }: RegisterPageProps) {
  function handleSubmit(data: { username: string; email: string; password: string; confirmPassword: string }) {
    // Placeholder: wire to real auth API
    onRegisterSuccess(data.username)
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <RegisterForm onSubmit={handleSubmit} onNavigateLogin={() => onNavigate('login')} />
    </div>
  )
}
