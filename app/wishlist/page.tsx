'use client'

import { useStore } from '@/app/context/CartContext'
import Link from 'next/link'
import AddToCartButton from '../components/AddToCartButton'
import { useSession } from 'next-auth/react'

export default function WishlistPage() {
  const { data: session, status } = useSession()
  const { wishlist, toggleWishlist } = useStore()

  if (status === "loading") return <p className="text-center p-10">Loading wishlist...</p>

  if (!session) {
    return (
      <main className="p-8 bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold text-[#4a3728] mb-4">Your Wishlist is Private</h1>
        <p className="text-[#a68f7d] mb-6 text-sm">Please sign in to save and view items in your wishlist.</p>
        <Link href="/login" className="bg-[#4a3728] text-white px-10 py-3 rounded-2xl shadow-lg">Sign In</Link>
      </main>
    )
  }

  if (wishlist.length === 0) {
    return (
      <main className="p-8 bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center">
         <div className="bg-white p-12 rounded-[3rem] border border-[#ede0d4] text-center shadow-sm">
            <h1 className="text-2xl font-bold text-[#4a3728] mb-4">No Favorites Yet</h1>
            <p className="text-[#a68f7d] mb-8 text-sm max-w-xs mx-auto">Start exploring and save the items you love for later.</p>
            <Link href="/product" className="bg-[#4a3728] text-white px-8 py-3 rounded-2xl hover:bg-[#5a4738] transition-all">
              Start Shopping
            </Link>
         </div>
      </main>
    )
  }

  return (
    <main className="p-8 bg-[#faf7f2] min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col mb-10 border-b border-[#ede0d4] pb-6">
          <h1 className="text-3xl font-bold text-[#4a3728]">My Wishlist</h1>
          <p className="text-[12px] text-[#a68f7d] mt-2 italic">Saved items for: {session.user?.email}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {wishlist.map((product) => (
            <div key={product.id} className="bg-white border border-[#ede0d4] rounded-[2rem] overflow-hidden shadow-sm flex flex-col group relative hover:shadow-md transition-shadow">
              <button 
                onClick={() => toggleWishlist(product)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-red-500 shadow-md hover:bg-red-500 hover:text-white transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              <Link href={`/product/${product.id}`}>
                <div className="aspect-square bg-[#fdfbf9] p-6">
                   <img src={product.thumbnail} alt={product.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <p className="text-[13px] font-bold text-[#4a3728] truncate">{product.title}</p>
                  <p className="text-[15px] font-extrabold text-[#bc6c25] mt-1">${product.price}</p>
                </div>
              </Link>

              <div className="px-5 pb-5 mt-auto">
                <AddToCartButton product={product} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}