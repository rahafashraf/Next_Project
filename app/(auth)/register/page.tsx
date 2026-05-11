'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import Link from 'next/link'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })

    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? 'Something went wrong')
      setLoading(false)
      return
    }

    const login = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (login?.error) {
      setError('Registration successful but login failed')
      setLoading(false)
    } else {
      window.location.href = '/'
    }
  }

  return (
    <main className="min-h-screen bg-[#faf9f7] flex items-center justify-center p-8">
      <div className="bg-white border border-[#e8e3dc] rounded-2xl p-8 w-full max-w-sm">
        <h1 className="text-xl font-semibold text-[#2a2520] mb-6 text-center">Create Account</h1>

        {error && <p className="text-red-500 text-[12px] mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input type="text" placeholder="Full Name" value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-[#e8e3dc] rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none focus:border-[#c8c2ba] bg-[#faf9f7]"
            required />
          <input type="email" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-[#e8e3dc] rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none focus:border-[#c8c2ba] bg-[#faf9f7]"
            required />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-[#e8e3dc] rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none focus:border-[#c8c2ba] bg-[#faf9f7]"
            required />
          <button type="submit" disabled={loading}
            className="bg-[#2a2520] text-white text-sm font-medium py-2.5 rounded-xl hover:bg-[#3a3530] transition-colors disabled:opacity-50">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-[12px] text-[#b0a89e] text-center mt-4">
          Already have an account?{' '}
          <Link href="/login" className="text-[#2a2520] underline">Sign In</Link>
        </p>
      </div>
    </main>
  )
}