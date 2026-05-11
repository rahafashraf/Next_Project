'use client'

import { useStore } from '@/app/context/CartContext'
import { toggleWishlistAction } from '@/app/actions'

export default function WishlistToggle({ product }: { product: any }) {
  const { toggleWishlist, isInWishlist } = useStore()
  const active = isInWishlist(product.id)

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault() 
    e.stopPropagation() 

    
    toggleWishlist(product)

    try {
      await toggleWishlistAction(product.id)
    } catch (error) {
      console.error("Sync failed", error)
    }
  }

  return (
    <button 
      onClick={handleToggle}
      className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:scale-110 active:scale-90 transition-all duration-300 group/heart"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="18" height="18" 
        viewBox="0 0 24 24" 
        fill={active ? "#ef4444" : "none"} 
        stroke={active ? "#ef4444" : "#a68f7d"} 
        strokeWidth="2"
        className="transition-colors duration-300"
      >
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </button>
  )
}