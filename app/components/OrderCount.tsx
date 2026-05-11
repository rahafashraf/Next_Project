'use client'

import { useEffect, useState } from 'react'

export default function OrderCount({ email }: { email: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const stored = localStorage.getItem(`orders_${email}`)
    setCount(parseInt(stored ?? '0'))
  }, [email])

  return (
    <div className="bg-white border border-[#e8e3dc] rounded-2xl p-6">
      <h2 className="text-[15px] font-semibold text-[#2a2520] mb-4">Order History</h2>
      {count === 0 ? (
        <p className="text-[13px] text-[#b0a89e] text-center py-4">No orders yet</p>
      ) : (
        <div className="flex justify-between items-center py-3">
          <p className="text-[13px] text-[#9a9590]">Total Orders</p>
          <p className="text-[13px] font-semibold text-[#2a2520]">{count} orders</p>
        </div>
      )}
    </div>
  )
}