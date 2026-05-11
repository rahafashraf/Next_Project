import AddToCartButton from '../../components/AddToCartButton'
import ProductDescription from '../../components/ProductDescription' 

type Props = { params: Promise<{ id: string }> }

export const revalidate = 60 

async function getProduct(id: string) {
  const res = await fetch(`https://dummyjson.com/products/${id}`)
  return res.json()
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const product = await getProduct(id)
  return { title: `${product.title} | E-Commerce` }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await getProduct(id)

  return (
    <main className="p-6 md:p-12 bg-[#faf7f2] min-h-screen flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white border border-[#ede0d4] rounded-[2.5rem] overflow-hidden shadow-sm flex flex-col md:flex-row transition-all">
      
        <div className="md:w-1/2 bg-[#fdfbf9] flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-[#ede0d4]">
          <div className="relative aspect-square w-full transform hover:scale-105 transition-transform duration-500">
            <img 
              src={product.thumbnail} 
              alt={product.title}
              className="w-full h-full object-contain" 
            />
          </div>
        </div>

        <div className="md:w-1/2 p-10 flex flex-col justify-center">
          <div className="mb-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#bc6c25] bg-[#fdf3eb] px-3 py-1 rounded-full">
              {product.category.replace('-', ' ')}
            </span>
          </div>

          <h1 className="text-3xl font-bold text-[#4a3728] mb-4 leading-[1.2]">
            {product.title}
          </h1>

     
          <ProductDescription text={product.description} />

          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-3xl font-extrabold text-[#4a3728]">
              ${product.price}
            </span>
          </div>

          <div className="w-full">
            <AddToCartButton product={{
              id: product.id,
              title: product.title,
              price: product.price,
              thumbnail: product.thumbnail,
            }} />
          </div>
        </div>
      </div>
    </main>
  )
}