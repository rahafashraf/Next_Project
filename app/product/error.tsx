'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="text-[#2a2520] text-lg font-medium">Something went wrong</p>
      <p className="text-[#b0a89e] text-sm">{error.message}</p>
      <button onClick={reset}
        className="bg-[#2a2520] text-white text-sm px-5 py-2 rounded-xl hover:bg-[#3a3530] transition-colors">
        Try again
      </button>
    </main>
  )
}