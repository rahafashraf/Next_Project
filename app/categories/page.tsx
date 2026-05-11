const categories = [
  { slug: 'smartphones', label: 'Smartphones', emoji: '📱' },
  { slug: 'laptops', label: 'Laptops', emoji: '💻' },
  { slug: 'fragrances', label: 'Fragrances', emoji: '🌸' },
  { slug: 'groceries', label: 'Groceries', emoji: '🛒' },
  { slug: 'home-decoration', label: 'Home Decor', emoji: '🏠' },
  { slug: 'furniture', label: 'Furniture', emoji: '🛋️' },
  { slug: 'tops', label: 'Tops & Shirts', emoji: '👕' },
  { slug: 'womens-dresses', label: 'Women Dresses', emoji: '👗' },
  { slug: 'womens-shoes', label: 'Women Shoes', emoji: '👠' },
  { slug: 'mens-shirts', label: 'Men Shirts', emoji: '👔' },
  { slug: 'mens-shoes', label: 'Men Shoes', emoji: '👟' },
  { slug: 'mens-watches', label: 'Men Watches', emoji: '⌚' },
  { slug: 'womens-watches', label: 'Women Watches', emoji: '⌚' },
  { slug: 'womens-bags', label: 'Women Bags', emoji: '👜' },
]

export default function CategoriesPage() {
  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-[#2a2520] mb-10 text-center">Categories</h1>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="bg-white border border-[#e8e3dc] rounded-2xl p-8 text-center hover:shadow-lg transition-all flex flex-col items-center gap-4"
            >
            
              <div className="text-4xl">{cat.emoji}</div> 
              
              <span className="font-semibold text-[#2a2520]">
                {cat.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}