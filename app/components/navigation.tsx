'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavigationItem {
  href: string
  title: string
}

export default function ActiveLink({ href, title }: NavigationItem) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`
        relative text-[13px] px-4 py-2 rounded-xl transition-all duration-500 font-medium
        ${isActive 
          ? 'text-[#4a3728] bg-[#f5f0eb] shadow-sm' 
          : 'text-[#3f342c] hover:text-[#4a3728] hover:bg-[#f5f0eb]/50' 
        }
      `}
    >
      {title}
      
      {isActive && (
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#bc6c25] rounded-full"></span>
      )}
    </Link>
  )
}