import { NextResponse } from 'next/server'
import { findUserByEmail, createUser } from '@/app/lib/users'

export async function POST(req: Request) {
  const { name, email, password } = await req.json()

  if (!name || !email || !password) {
    return NextResponse.json({ error: 'All fields required' }, { status: 400 })
  }

  const existing = findUserByEmail(email)
  if (existing) {
    return NextResponse.json({ error: 'Email already exists' }, { status: 400 })
  }

  createUser(name, email, password)
  return NextResponse.json({ success: true })
}