import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google' 
import FacebookProvider from 'next-auth/providers/facebook' 
import Credentials from 'next-auth/providers/credentials'
import { findUserByEmail } from '@/app/lib/users'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
  
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    
  
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    }),


    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const user = findUserByEmail(credentials?.email as string)
        if (!user) return null
        if (user.password !== credentials?.password) return null
        return { id: user.id, name: user.name, email: user.email }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: { 
    signIn: '/login' 
  },
  session: { 
    strategy: 'jwt' 
  },
  callbacks: {
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub!
      }
      return session
    },
  },
})