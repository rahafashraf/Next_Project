import { Suspense } from 'react'
import ProductList from '../components/ProductList'
import Spinner from '../components/Spinner'

type Props = {
  searchParams: Promise<{ category?: string; q?: string; sort?: string }> 
}

export const metadata = { title: 'Products | E-Commerce' }

export default async function ProductsPage({ searchParams }: Props) {
  const { category, q, sort } = await searchParams
  const query = q ?? ''
  const currentSort = sort ?? 'default'

  const allCategories = [
    { slug: 'all', label: 'All Products' },
    { slug: 'smartphones', label: 'Smartphones' },
    { slug: 'laptops', label: 'Laptops' },
    { slug: 'fragrances', label: 'Fragrances' },
    { slug: 'groceries', label: 'Groceries' },
    { slug: 'home-decoration', label: 'Home Decor' },
    { slug: 'furniture', label: 'Furniture' },
  ]

  const sortOptions = [
    { label: 'Default', value: 'default' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
  ]

  return (
    <main className="p-4 md:p-8 bg-[#faf7f2] min-h-screen">
   
      <div className="max-w-7xl mx-auto mb-10">
        <form action="/product" method="GET" className="w-full flex justify-center">
          {category && <input type="hidden" name="category" value={category} />}
          {sort && <input type="hidden" name="sort" value={sort} />}
          <div className="relative w-full max-w-lg group">
            <input
              name="q"
              defaultValue={query}
              placeholder="Search our collection..."
              className="w-full border border-[#ede0d4] rounded-2xl px-6 py-3.5 text-sm bg-white text-[#4a3728] shadow-sm outline-none focus:border-[#bc6c25] focus:ring-4 focus:ring-[#bc6c25]/5 transition-all"
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a68f7d] group-focus-within:text-[#bc6c25] transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
               </svg>
            </button>
          </div>
        </form>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10">
    
        <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
    
          <div className="bg-white border border-[#ede0d4] rounded-[2rem] p-7 sticky top-24 shadow-sm">
            <h2 className="text-[11px] font-bold text-[#a68f7d] mb-6 uppercase tracking-[0.2em] ml-1 border-b border-[#faf7f2] pb-2">
              Collections
            </h2>
            <div className="flex flex-col gap-2">
              {allCategories.map((cat) => {
                const isActive = (!category && cat.slug === 'all') || category === cat.slug
                return (
                  <a
                    key={cat.slug}
                    href={cat.slug === 'all' ? `/product?sort=${currentSort}` : `/product?category=${cat.slug}${query ? `&q=${query}` : ''}&sort=${currentSort}`}
                    className={`text-[13px] px-5 py-3 rounded-2xl transition-all flex items-center justify-between group
                      ${isActive 
                        ? 'bg-[#4a3728] text-white font-bold shadow-md shadow-[#4a3728]/10 scale-[1.02]' 
                        : 'text-[#a68f7d] hover:bg-[#faf7f2] hover:text-[#4a3728]'
                      }`}
                  >
                    {cat.label}
                    {isActive && <span className="w-1.5 h-1.5 bg-[#bc6c25] rounded-full shadow-[0_0_8px_#bc6c25]"></span>}
                  </a>
                )
              })}
            </div>

            <h2 className="text-[11px] font-bold text-[#a68f7d] mt-10 mb-6 uppercase tracking-[0.2em] ml-1 border-b border-[#faf7f2] pb-2">
              Sort By
            </h2>
            <div className="flex flex-col gap-2">
              {sortOptions.map((opt) => (
                <a
                  key={opt.value}
                  href={`/product?${category ? `category=${category}&` : ''}${query ? `q=${query}&` : ''}sort=${opt.value}`}
                  className={`text-[12px] px-5 py-3 rounded-2xl transition-all ${
                    currentSort === opt.value 
                    ? 'border border-[#bc6c25] text-[#bc6c25] font-bold bg-[#bc6c25]/5' 
                    : 'text-[#a68f7d] hover:text-[#4a3728]'
                  }`}
                >
                  {opt.label}
                </a>
              ))}
            </div>
          </div>
        </aside>

        <section className="flex-1">
          <Suspense fallback={<Spinner />}>
      
            <ProductList category={category} query={query} sort={currentSort} />
          </Suspense>
        </section>

      </div>
    </main>
  )
}