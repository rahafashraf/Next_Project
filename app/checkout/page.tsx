'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useStore } from '../context/CartContext'

export default function CheckoutPage() {
  const { data: session } = useSession()
  const { items, clearCart } = useStore()
  const router = useRouter()

  const [form, setForm] = useState({
    name: session?.user?.name ?? '',
    email: session?.user?.email ?? '',
    address: '',
    city: '',
    postal: '',
    card: '',
    expiry: '',
    cvv: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [success, setSuccess] = useState(false)

  function validate() {
    const newErrors: Record<string, string> = {}
    if (!form.name) newErrors.name = 'Name is required'
    if (!form.email) newErrors.email = 'Email is required'
    if (!form.address) newErrors.address = 'Address is required'
    if (!form.city) newErrors.city = 'City is required'
    if (!form.postal) newErrors.postal = 'Postal code is required'
    if (!form.card || form.card.length < 16) newErrors.card = 'Valid card number required'
    if (!form.expiry) newErrors.expiry = 'Expiry required'
    if (!form.cvv || form.cvv.length < 3) newErrors.cvv = 'Valid CVV required'
    return newErrors
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const email = session?.user?.email ?? 'guest'
    const key = `orders_${email}`
    const current = parseInt(localStorage.getItem(key) ?? '0')
    localStorage.setItem(key, String(current + 1))

    clearCart()
    setSuccess(true)
  }

  if (success) {
    return (
      <main className="p-8 bg-[#faf9f7] min-h-screen flex items-center justify-center">
        <div className="bg-white border border-[#e8e3dc] rounded-2xl p-8 max-w-sm w-full text-center">
          <div className="text-4xl mb-4">✓</div>
          <h1 className="text-lg font-semibold text-[#2a2520] mb-2">Order Placed!</h1>
          <p className="text-[13px] text-[#9a9590] mb-6">Your order has been successfully registered.</p>
          <button
            onClick={() => router.push('/')}
            className="bg-[#2a2520] text-white text-sm font-medium py-2.5 px-6 rounded-xl hover:bg-[#3a3530] transition-colors">
            Back to Home
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-semibold text-[#2a2520] mb-6">Checkout</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <div className="bg-white border border-[#e8e3dc] rounded-2xl p-6">
            <h2 className="text-[14px] font-semibold text-[#2a2520] mb-4">Shipping Information</h2>
            <div className="flex flex-col gap-3">

              <div>
                <input name="name" placeholder="Full Name" value={form.name}
                  onChange={handleChange}
                  className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                    ${errors.name ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                {errors.name && <p className="text-red-400 text-[11px] mt-1">{errors.name}</p>}
              </div>

              <div>
                <input name="email" placeholder="Email" value={form.email}
                  onChange={handleChange}
                  className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                    ${errors.email ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
              </div>

              <div>
                <input name="address" placeholder="Address" value={form.address}
                  onChange={handleChange}
                  className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                    ${errors.address ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                {errors.address && <p className="text-red-400 text-[11px] mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input name="city" placeholder="City" value={form.city}
                    onChange={handleChange}
                    className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                      ${errors.city ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                  {errors.city && <p className="text-red-400 text-[11px] mt-1">{errors.city}</p>}
                </div>
                <div>
                  <input name="postal" placeholder="Postal Code" value={form.postal}
                    onChange={handleChange}
                    className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                      ${errors.postal ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                  {errors.postal && <p className="text-red-400 text-[11px] mt-1">{errors.postal}</p>}
                </div>
              </div>

            </div>
          </div>

     
          <div className="bg-white border border-[#e8e3dc] rounded-2xl p-6">
            <h2 className="text-[14px] font-semibold text-[#2a2520] mb-4">Payment</h2>
            <div className="flex flex-col gap-3">

              <div>
                <input name="card" placeholder="Card Number (16 digits)" value={form.card}
                  onChange={handleChange} maxLength={16}
                  className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                    ${errors.card ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                {errors.card && <p className="text-red-400 text-[11px] mt-1">{errors.card}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input name="expiry" placeholder="MM/YY" value={form.expiry}
                    onChange={handleChange}
                    className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                      ${errors.expiry ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                  {errors.expiry && <p className="text-red-400 text-[11px] mt-1">{errors.expiry}</p>}
                </div>
                <div>
                  <input name="cvv" placeholder="CVV" value={form.cvv}
                    onChange={handleChange} maxLength={3}
                    className={`border rounded-xl px-4 py-2.5 text-sm text-[#2a2520] outline-none w-full bg-[#faf9f7]
                      ${errors.cvv ? 'border-red-400' : 'border-[#e8e3dc] focus:border-[#c8c2ba]'}`} />
                  {errors.cvv && <p className="text-red-400 text-[11px] mt-1">{errors.cvv}</p>}
                </div>
              </div>

            </div>
          </div>

          <button type="submit"
            className="w-full bg-[#2a2520] text-white text-sm font-medium py-3 rounded-xl hover:bg-[#3a3530] transition-colors">
            Place Order
          </button>

        </form>
      </div>
    </main>
  )
}