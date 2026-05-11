type Props = {
  searchParams: Promise<{ q?: string }>
}

export const dynamic = 'force-dynamic'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
  category: string
}

async function searchProducts(q: string): Promise<Product[]> {
  const res = await fetch(`https://dummyjson.com/products/search?q=${q}`, {
    cache: 'no-store'
  })
  const data = await res.json()
  return data.products
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q ?? ''
  const products = query ? await searchProducts(query) : []

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <h1 className="text-2xl font-semibold text-[#2a2520] mb-6">
        {query ? `Results for "${query}"` : 'Search Products'}
      </h1>

      <form action="/search" method="GET">
        <input
          name="q"
          defaultValue={query}
          placeholder="Search..."
          className="border border-[#e8e3dc] rounded-xl px-4 py-2 text-sm w-full max-w-sm mb-6 bg-white text-[#2a2520] outline-none focus:border-[#c8c2ba]"
        />
      </form>

      {products.length === 0 && query && (
        <p className="text-[#b0a89e] text-sm">No results found.</p>
      )}

      <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product: Product) => (
          <a key={product.id} href={`/product/${product.id}`}
            className="bg-white border border-[#e8e3dc] rounded-xl overflow-hidden hover:border-[#c8c2ba] transition-colors block">
            <img src={product.thumbnail} alt={product.title}
              className="w-full aspect-square object-cover bg-[#f0ece5]" />
            <div className="p-3">
              <p className="text-[13px] font-medium text-[#2a2520] truncate">{product.title}</p>
              <p className="text-[11px] text-[#b0a89e] mt-1 mb-2">{product.category}</p>
              <p className="text-[13px] font-semibold text-[#3a8c5c]">${product.price}</p>
            </div>
          </a>
        ))}
      </div>
    </main>
  )
}