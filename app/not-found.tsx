import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="text-6xl font-bold text-[#e8e3dc]">404</p>
      <p className="text-[#2a2520] text-lg font-medium">Page not found</p>
      <Link href="/"
        className="bg-[#2a2520] text-white text-sm px-5 py-2 rounded-xl hover:bg-[#3a3530] transition-colors">
        Back to Home
      </Link>
    </main>
  )
}