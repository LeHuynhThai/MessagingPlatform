import { useState } from 'react'
import LoginForm from '../components/LoginForm'
import { useAuth } from '@/hooks/useAuth'
import { extractApiErrorMessage } from '@/utils/errorUtils'

interface LoginPageProps {
  onNavigate: (page: 'login' | 'register') => void
}

export default function Login({ onNavigate }: LoginPageProps) {
  const { login } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(data: { username: string; password: string }) {
    setError(null)
    setIsLoading(true)
    try {
      await login(data.username, data.password)
      // App.tsx will automatically render Home once auth context user is set
    } catch (err: unknown) {
      setError(extractApiErrorMessage(err, 'Invalid username or password.'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <LoginForm
        onSubmit={handleSubmit}
        onNavigateRegister={() => onNavigate('register')}
        error={error}
        isLoading={isLoading}
      />
    </div>
  )
}
