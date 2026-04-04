import { useState } from 'react'
import RegisterForm from '../components/RegisterForm'
import { useAuth } from '@/hooks/useAuth'
import { extractApiErrorMessage } from '@/utils/errorUtils'

interface RegisterPageProps {
  onNavigate: (page: 'login' | 'register') => void
}

export default function Register({ onNavigate }: RegisterPageProps) {
  const { register } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(data: { username: string; email: string; password: string; confirmPassword: string }) {
    setError(null)
    setIsLoading(true)
    try {
      await register(data.username, data.email, data.password)
      // App.tsx will automatically render Home once auth context user is set
    } catch (err: unknown) {
      setError(extractApiErrorMessage(err, 'Registration failed. Please try again.'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <RegisterForm
        onSubmit={handleSubmit}
        onNavigateLogin={() => onNavigate('login')}
        error={error}
        isLoading={isLoading}
      />
    </div>
  )
}
