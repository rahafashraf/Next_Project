'use client'

import { useState } from 'react'

export default function ProductDescription({ text }: { text: string }) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (text.length <= 100) {
    return <p className="text-[14px] text-[#a68f7d] mb-8 leading-relaxed font-medium">{text}</p>
  }

  return (
    <div className="mb-8">
      <p className="text-[14px] text-[#a68f7d] leading-relaxed font-medium transition-all duration-300">
        {isExpanded ? text : `${text.substring(0, 100)}...`}
      </p>
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-[#bc6c25] text-[12px] font-bold mt-2 hover:underline underline-offset-4"
      >
        {isExpanded ? 'See Less' : 'See More'}
      </button>
    </div>
  )
}