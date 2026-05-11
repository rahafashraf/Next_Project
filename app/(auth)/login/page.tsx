'use client'

import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (res?.error) {
      setError('Invalid email or password')
      setLoading(false)
    } else {
      router.push('/')
    }
  }

  return (
    <main className="min-h-screen bg-[#faf9f7] flex items-center justify-center p-8">
      <div className="bg-white border border-[#e8e3dc] rounded-2xl p-8 w-full max-w-sm">
        <h1 className="text-xl font-semibold text-[#2a2520] mb-6 text-center">Sign In</h1>

        {error && (
          <p className="text-red-500 text-[12px] mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-[#e8e3dc] rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none focus:border-[#c8c2ba] bg-[#faf9f7]"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-[#e8e3dc] rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none focus:border-[#c8c2ba] bg-[#faf9f7]"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#2a2520] text-white text-sm font-medium py-2.5 rounded-xl hover:bg-[#3a3530] transition-colors disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-[#e8e3dc]" />
          <span className="text-[11px] text-[#b0a89e]">or</span>
          <div className="flex-1 h-px bg-[#e8e3dc]" />
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => signIn('google', { callbackUrl: '/' })}
            className="border border-[#e8e3dc] rounded-xl py-2.5 text-sm text-[#2a2520] hover:bg-[#f5f1eb] transition-colors">
            Continue with Google
          </button>
          <button
            onClick={() => signIn('facebook', { callbackUrl: '/' })}
            className="border border-[#e8e3dc] rounded-xl py-2.5 text-sm text-[#2a2520] hover:bg-[#f5f1eb] transition-colors">
            Continue with Facebook
          </button>
        </div>

        <p className="text-[12px] text-[#b0a89e] text-center mt-4">
          Don't have an account?{' '}
          <Link href="/register" className="text-[#2a2520] underline">Register</Link>
        </p>
      </div>
    </main>
  )
}