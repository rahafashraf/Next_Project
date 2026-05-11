'use client'

import { useSession, signOut } from 'next-auth/react'
import { useStore } from '@/app/context/CartContext' 
import { useQuery } from '@tanstack/react-query'
import ActiveLink from './navigation'
import Link from 'next/link'

const links = [
  { href: '/', title: 'Home' },
  { href: '/product', title: 'Shop' },
  { href: '/wishlist', title: 'Wishlist' },
  { href: '/categories', title: 'Categories' },
]

export default function Navbar() {
  const { data: session } = useSession()
  const { wishlist, items } = useStore() 

  const { data: profileData } = useQuery({
    queryKey: ['profile'],
    queryFn: () => session?.user || null, 
    initialData: session?.user,
    enabled: !!session?.user,
  })

  const displayName = profileData?.name || session?.user?.name

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#ede0d4] px-8 py-3 flex items-center shadow-sm">
      
  
      <div className="mr-10 font-bold text-[18px] text-[#4a3728] tracking-tighter">
        <Link href="/">E-SHOP<span className="text-[#bc6c25]">.</span></Link>
      </div>

      <div className="hidden md:flex gap-6 items-center">
        {links.map((link) => (
          <div key={link.href} className="relative group">
            <ActiveLink href={link.href} title={link.title} />
            {link.title === 'Wishlist' && wishlist.length > 0 && (
              <span className="absolute -top-1 -right-4 bg-[#bc6c25] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                {wishlist.length}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-5">
     
        <Link href="/cart" className="relative group p-2 flex items-center justify-center">
    
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="22" 
            height="22" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            className="text-[#a68f7d] group-hover:text-[#bc6c25] transition-colors duration-300"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="1.5" 
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
            />
          </svg>
          
      
          {items.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#4a3728] text-[9px] font-bold text-white shadow-sm group-hover:bg-[#bc6c25] transition-colors">
              {items.length}
            </span>
          )}
        </Link>

        <div className="h-4 w-[1px] bg-[#ede0d4]"></div>

        {session?.user ? (
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[11px] font-bold text-[#4a3728] uppercase tracking-tighter">
                {displayName}
              </span>
              <Link href="/profile" className="text-[10px] text-[#a68f7d] hover:text-[#bc6c25] transition-colors font-medium">
                View Profile
              </Link>
            </div>
            
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="text-[11px] font-bold px-5 py-2 rounded-xl bg-[#faf7f2] text-[#4a3728] border border-[#ede0d4] hover:bg-[#4a3728] hover:text-white transition-all duration-300"
            >
              Log Out
            </button>
          </div>
        ) : (
          <Link href="/login" className="text-[11px] font-bold px-6 py-2.5 rounded-xl bg-[#4a3728] text-white hover:bg-[#bc6c25] transition-colors">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  )
}