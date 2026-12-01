import { getAvailabilityBadgeClasses } from '../utils/productHelpers'

function ProductCard({ product, onSelect }) {
  const statusStyles = getAvailabilityBadgeClasses(product.availabilityStatus)
  const discount = Math.round(product.discountPercentage || 0)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/75 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.28)]">
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`${product.title} — პროდუქტის დეტალების ნახვა`}
        className="flex h-full w-full cursor-pointer flex-col text-left focus:ring-2 focus:ring-emerald-400 focus:outline-none focus:ring-inset"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950/90">
          <img
            src={product.thumbnail || product.images?.[0]}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

          <span
            className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur-md ${statusStyles.container}`}
          >
            <span
              className={`h-2 w-2 rounded-full ${statusStyles.dot}`}
              aria-hidden="true"
            />
            {product.availabilityStatus}
          </span>

          {discount >= 5 && (
            <span className="absolute top-3 right-3 rounded-full border border-cyan-500/30 bg-cyan-500/15 px-2.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
              -{discount}%
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-lg font-extrabold text-emerald-400">
                ${Number(product.price).toFixed(2)}
              </span>
              <span className="text-xs font-medium text-amber-300">
                ★ {Number(product.rating).toFixed(1)}
              </span>
            </div>

            <h2 className="mt-1 line-clamp-1 text-base font-bold text-white transition-colors group-hover:text-emerald-300">
              {product.title}
            </h2>

            <dl className="mt-3 space-y-2 text-xs sm:text-sm">
              <div className="flex items-start justify-between gap-2">
                <dt className="shrink-0 text-slate-400">ბრენდი:</dt>
                <dd className="truncate font-medium text-slate-200">
                  {product.brand || 'Generic'}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-2">
                <dt className="shrink-0 text-slate-400">კატეგორია:</dt>
                <dd className="truncate font-medium text-cyan-300/90">
                  {product.category}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-2 border-t border-slate-800/80 pt-2">
                <dt className="shrink-0 text-slate-400">მარაგი:</dt>
                <dd className="truncate font-medium text-slate-200">
                  {product.stock} ერთეული
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs font-medium text-emerald-400">
            <span>დეტალების ნახვა</span>
            <span
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </div>
        </div>
      </button>
    </article>
  )
}

export default ProductCard
