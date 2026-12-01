import ProductCard from './ProductCard'

function ProductGrid({ products, onSelectProduct }) {
  return (
    <section aria-label="ტექნიკის პროდუქტების სია">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={onSelectProduct}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductGrid
