'use client'
import { useStore } from '../context/CartContext'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
}

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useStore()

  const handleAddToCart = () => {
    addToCart(product)
    alert(`${product.title} added to cart! ✅`)
  }

  return (
    <button
      onClick={handleAddToCart}
      className="w-full bg-[#2a2520] text-white text-sm font-bold py-4 rounded-2xl hover:bg-[#4a3728] transition-all transform active:scale-95 shadow-lg shadow-[#2a2520]/10 flex items-center justify-center gap-2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      Add to Cart
    </button>
  )
}