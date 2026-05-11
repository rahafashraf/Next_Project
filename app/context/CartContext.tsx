'use client'
import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { useSession } from 'next-auth/react'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
  category?: string
}
type CartItem = Product & { quantity: number }
type StoreContextType = {
  items: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void
  decreaseQuantity: (id: number) => void
  clearCart: () => void
  wishlist: Product[]
  toggleWishlist: (product: Product) => void
  isInWishlist: (id: number) => boolean
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession()
  const userEmail = session?.user?.email
  const [items, setItems] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Product[]>([])

  useEffect(() => {
    if (status === 'authenticated' && userEmail) {
      const savedCart = localStorage.getItem(`cart_${userEmail}`)
      const savedWishlist = localStorage.getItem(`wishlist_${userEmail}`)
      setItems(savedCart ? JSON.parse(savedCart) : [])
      setWishlist(savedWishlist ? JSON.parse(savedWishlist) : [])
    } else if (status === 'unauthenticated') {
      setItems([])
      setWishlist([])
    }
  }, [userEmail, status])

  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`cart_${userEmail}`, JSON.stringify(items))
      localStorage.setItem(`wishlist_${userEmail}`, JSON.stringify(wishlist))
    }
  }, [items, wishlist, userEmail])

  function addToCart(product: Product) {
    if (!userEmail) {
      alert("Please sign in to add items to your cart")
      return
    }
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  function decreaseQuantity(id: number) {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id)
      if (existing && existing.quantity === 1) {
        return prev.filter((i) => i.id !== id)
      }
      return prev.map((i) => i.id === id ? { ...i, quantity: i.quantity - 1 } : i)
    })
  }

  function removeFromCart(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  function clearCart() {
    setItems([])
  }

  function toggleWishlist(product: Product) {
    if (!userEmail) {
      alert("Please sign in to manage your wishlist")
      return
    }
    setWishlist((prev) => {
      const isExist = prev.find((item) => item.id === product.id)
      if (isExist) return prev.filter((item) => item.id !== product.id)
      return [...prev, product]
    })
  }

  function isInWishlist(id: number) {
    return wishlist.some((item) => item.id === id)
  }

  return (
    <StoreContext.Provider value={{
      items, addToCart, removeFromCart, decreaseQuantity, clearCart,
      wishlist, toggleWishlist, isInWishlist
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error("useStore must be used within StoreProvider")
  return context
}