import { Suspense } from 'react'
import ProductList from '../../components/ProductList'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: `${slug} | E-Commerce` }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold text-[#2a2520] mb-6 capitalize">{slug}</h1>
        <Suspense fallback={<div className="text-[#9a9590] animate-pulse">Loading...</div>}>
          <ProductList category={slug} />
        </Suspense>
      </div>
    </main>
  )
}