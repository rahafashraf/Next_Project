import Link from 'next/link'
import AddToCartButton from './AddToCartButton'
import WishlistToggle from '../components/WishlistToggle'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
  category: string
}


type Props = { category?: string; query?: string; sort?: string }

async function getProducts(category?: string, query?: string, sort?: string): Promise<Product[]> {
  let url = 'https://dummyjson.com/products'
  
  if (query) {
    url = `https://dummyjson.com/products/search?q=${query}`
  } else if (category && category !== 'all') {
    url = `https://dummyjson.com/products/category/${category}`
  }
  
  const res = await fetch(url, { cache: 'no-store' })
  const data = await res.json()
  let products = data.products ?? []

  if (sort === 'price_asc') {
    products.sort((a: Product, b: Product) => a.price - b.price)
  } else if (sort === 'price_desc') {
    products.sort((a: Product, b: Product) => b.price - a.price)
  }

  return products
}

export default async function ProductList({ category, query, sort }: Props) {
  const products = await getProducts(category, query, sort)

  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-[#a68f7d] text-sm italic">No products found in this collection.</p>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto"> 
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"> 
        {products.map((product: Product) => (
          <div key={product.id}
            className="bg-white border border-[#ede0d4] rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-[#4a3728]/5 transition-all duration-300 flex flex-col group relative">
            
            <div className="absolute top-3 right-3 z-20">
              <WishlistToggle product={product} />
            </div>

            <Link href={`/product/${product.id}`}>
              <div className="relative overflow-hidden">
                <img 
                  src={product.thumbnail} 
                  alt={product.title}
                  className="w-full aspect-square object-cover bg-[#f5f0eb] group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

              <div className="p-4"> 
                <p className="text-[14px] font-bold text-[#4a3728] truncate">{product.title}</p>
                <p className="text-[11px] uppercase tracking-wider font-bold text-[#a68f7d] mt-1 mb-3">
                  {product.category.replace('-', ' ')}
                </p>
                <p className="text-[16px] font-extrabold text-[#bc6c25]">${product.price}</p>
              </div>
            </Link>

            <div className="px-4 pb-4 mt-auto">
              <AddToCartButton product={{
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}