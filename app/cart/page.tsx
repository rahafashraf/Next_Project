'use client'

import { useStore } from '../context/CartContext'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

export default function CartPage() {
  const { data: session, status } = useSession()
  const { items, removeFromCart, addToCart, decreaseQuantity } = useStore()
  
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (status === "loading") return <p className="text-center p-10">Loading...</p>

  if (!session) {
    return (
      <main className="min-h-screen bg-[#faf9f7] flex flex-col items-center justify-center p-8">
        <div className="text-center bg-white border border-[#e8e3dc] p-10 rounded-[2.5rem] shadow-sm">
          <h1 className="text-2xl font-bold text-[#2a2520] mb-4">Please Sign In</h1>
          <p className="text-[#b0a89e] mb-8">You need to be logged in to view your personal cart.</p>
          <Link href="/login" className="bg-[#2a2520] text-white px-8 py-3 rounded-xl hover:bg-[#3a3530] transition-all">
            Go to Login
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <div className="max-w-xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-[#2a2520]">My Shopping Cart</h1>
          <p className="text-[12px] text-[#b0a89e] mt-1">Logged in as: {session.user?.email}</p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white border border-[#e8e3dc] rounded-2xl p-10 text-center">
            <p className="text-[#b0a89e] text-sm mb-4">Your cart is empty</p>
            <Link href="/product" className="text-[#2a2520] underline text-sm font-medium">Continue Shopping</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div key={item.id}
                className="bg-white border border-[#e8e3dc] rounded-xl p-4 flex items-center gap-4 hover:border-[#c8c2ba] transition-colors">
                <img src={item.thumbnail} alt={item.title}
                  className="w-16 h-16 rounded-lg object-cover bg-[#f0ece5]" />
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-[#2a2520]">{item.title}</p>
                  <p className="text-[12px] text-[#b0a89e] mt-0.5">${item.price.toFixed(2)} each</p>
                </div>

                <div className="flex items-center gap-2 bg-[#fdfbf9] border border-[#ede0d4] rounded-2xl p-1">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="w-7 h-7 flex items-center justify-center font-bold text-[#4a3728] hover:bg-white hover:shadow-sm rounded-xl transition-all"
                  >
                    -
                  </button>
                  <span className="font-bold text-[#4a3728] min-w-[20px] text-center text-sm">{item.quantity}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="w-7 h-7 flex items-center justify-center font-bold text-[#4a3728] hover:bg-white hover:shadow-sm rounded-xl transition-all"
                  >
                    +
                  </button>
                </div>

                <p className="text-[13px] font-semibold text-[#3a8c5c]">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              </div>
            ))}

            <div className="bg-white border border-[#e8e3dc] rounded-xl p-5 mt-4 flex justify-between items-center shadow-sm">
              <p className="text-[14px] font-semibold text-[#2a2520]">Order Total</p>
              <p className="text-[18px] font-bold text-[#3a8c5c]">${total.toFixed(2)}</p>
            </div>

            <Link href="/checkout"
              className="w-full bg-[#2a2520] text-white text-sm font-medium py-4 rounded-xl hover:bg-[#3a3530] transition-all text-center shadow-md">
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}