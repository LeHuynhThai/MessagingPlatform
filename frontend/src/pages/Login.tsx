import React from 'react'
import LoginForm from '../components/LoginForm'

interface LoginPageProps {
  onBack?: () => void
}

export default function Login({ onBack }: LoginPageProps) {
  function handleSubmit(data: { username: string; password: string }) {
    // EN: Placeholder - wire to authentication logic
    console.log('Login submit', data)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="absolute top-6 left-6">
        <button onClick={onBack} className="px-3 py-1 border rounded bg-white">Back</button>
      </div>

      <LoginForm onSubmit={handleSubmit} />
    </div>
  )
}
