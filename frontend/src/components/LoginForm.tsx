import React, { useState } from 'react'

interface LoginFormProps {
  onSubmit?: (data: { username: string; password: string }) => void
  submitLabel?: string
}

export default function LoginForm({ onSubmit, submitLabel = 'Login' }: LoginFormProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (onSubmit) onSubmit({ username, password })
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-lg p-8 shadow" aria-label="login form">
      <h2 className="text-center text-xl font-semibold mb-6">LOGIN</h2>

      <label htmlFor="username" className="block text-sm font-medium text-gray-700">
        Username
      </label>
      <input
        id="username"
        name="username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        className="mt-1 mb-4 block w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-required="true"
      />

      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="mt-1 mb-6 block w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-required="true"
      />

      <div className="flex justify-center">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:ring-2 focus:ring-blue-500"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
