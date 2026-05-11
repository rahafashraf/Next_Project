import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#faf9f7] font-sans">
    
      <section className="relative min-h-screen flex items-center overflow-hidden">
     
        <div className="absolute inset-0 z-0">
    
          <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f7] via-[#faf9f7]/80 to-transparent z-10" />

     
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
            alt="Store Hero"
            className="w-full h-full object-cover"
          />
        </div>

      
        <div className="container mx-auto px-8 relative z-20 max-w-6xl">
          <div className="max-w-2xl space-y-6">
            <span className="text-[#bc6c25] font-bold tracking-widest uppercase text-sm">
              New Collection 2026
            </span>

            <h1 className="text-6xl md:text-7xl font-serif text-[#2a2520] leading-tight">
              Elevate Your <br />
              <span className="italic font-light text-[#a68f7d]">
                Daily Lifestyle
              </span>
            </h1>

            <p className="text-lg text-[#5e5449] max-w-lg leading-relaxed">
              Discover our curated selection of premium products designed for
              those who appreciate the finer details. Quality meets aesthetics.
            </p>

            <div className="flex gap-4 pt-6">
              <Link
                href="/product"
                className="bg-[#2a2520] text-[#faf9f7] py-4 px-10 rounded-2xl font-semibold shadow-xl hover:bg-[#3d362e] hover:-translate-y-1 transition-all duration-300"
              >
                Explore Shop
              </Link>

    
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}