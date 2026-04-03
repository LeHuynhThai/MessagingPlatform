import RegisterForm from '../components/RegisterForm'

interface RegisterPageProps {
  onNavigate: (page: 'login' | 'register') => void
}

export default function Register({ onNavigate }: RegisterPageProps) {
  function handleSubmit(data: { username: string; email: string; password: string; confirmPassword: string }) {
    console.log('Register submit', data)
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <RegisterForm onSubmit={handleSubmit} onNavigateLogin={() => onNavigate('login')} />
    </div>
  )
}
