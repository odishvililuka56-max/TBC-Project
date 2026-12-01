import { useEffect, useRef } from 'react'
import { getAvailabilityBadgeClasses } from '../utils/productHelpers'

function ProductModal({ product, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!product) {
    return null
  }

  const statusStyles = getAvailabilityBadgeClasses(product.availabilityStatus)

  const detailItems = [
    { label: 'ფასი', value: `$${Number(product.price).toFixed(2)}` },
    {
      label: 'ფასდაკლება',
      value: `${Number(product.discountPercentage || 0).toFixed(1)}%`,
    },
    { label: 'ბრენდი', value: product.brand || 'არ არის მითითებული' },
    { label: 'კატეგორია', value: product.category },
    { label: 'მარაგი', value: `${product.stock} ერთეული` },
    { label: 'რეიტინგი', value: `★ ${Number(product.rating).toFixed(2)} / 5` },
    {
      label: 'გარანტია',
      value: product.warrantyInformation || 'სტანდარტული გარანტია',
    },
    {
      label: 'მიწოდება',
      value: product.shippingInformation || 'სტანდარტული მიწოდება',
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 shadow-[0_25px_70px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="მოდალური ფანჯრის დახურვა"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-950/85 text-slate-300 transition hover:border-emerald-400/50 hover:text-white focus:ring-2 focus:ring-emerald-400 focus:outline-none"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d="M18 6 6 18M6 6l12 12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-5">
          <div className="relative flex items-center justify-center bg-slate-950/90 p-6 md:col-span-2">
            <img
              src={product.images?.[0] || product.thumbnail}
              alt={product.title}
              className="max-h-72 w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-3">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2 pr-8">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles.container}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${statusStyles.dot}`}
                    aria-hidden="true"
                  />
                  {product.availabilityStatus}
                </span>
                <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300">
                  {product.sku || `ID #${product.id}`}
                </span>
              </div>

              <h2
                id="product-modal-title"
                className="text-2xl font-bold text-white"
              >
                {product.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {product.description}
              </p>

              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detailItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-3"
                  >
                    <dt className="text-xs font-medium text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold break-words text-slate-100">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl bg-slate-800 px-5 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
              >
                დახურვა
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
