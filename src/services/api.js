const BASE_URL = 'https://dummyjson.com/products'

export const TECH_CATEGORIES = [
  'smartphones',
  'laptops',
  'tablets',
  'mobile-accessories',
]

const PAGE_SIZE = 12

/**
 * Fetches tech-store products from DummyJSON API with category, search,
 * availability filtering, and pagination, while supporting AbortController.
 */
export async function fetchProducts({
  page = 1,
  search = '',
  category = '',
  status = '',
  signal,
}) {
  const categoriesToFetch = category ? [category] : TECH_CATEGORIES

  const responses = await Promise.all(
    categoriesToFetch.map(async (cat) => {
      const response = await fetch(`${BASE_URL}/category/${cat}?limit=0`, {
        signal,
      })

      if (!response.ok) {
        throw new Error(
          `პროდუქტების ჩატვირთვა ვერ მოხერხდა (HTTP ${response.status}). გთხოვთ, სცადოთ თავიდან.`
        )
      }

      const data = await response.json()

      if (!data || !Array.isArray(data.products)) {
        throw new Error('სერვერმა მოულოდნელი ფორმატის პასუხი დააბრუნა.')
      }

      return data.products
    })
  )

  let allProducts = responses.flat()

  const normalizedSearch = search.trim().toLowerCase()
  if (normalizedSearch) {
    allProducts = allProducts.filter((product) => {
      const titleMatch = product.title?.toLowerCase().includes(normalizedSearch)
      const brandMatch = product.brand?.toLowerCase().includes(normalizedSearch)
      const categoryMatch = product.category
        ?.toLowerCase()
        .includes(normalizedSearch)

      return titleMatch || brandMatch || categoryMatch
    })
  }

  if (status) {
    allProducts = allProducts.filter(
      (product) => product.availabilityStatus === status
    )
  }

  const totalCount = allProducts.length
  const totalPages = totalCount > 0 ? Math.ceil(totalCount / PAGE_SIZE) : 0
  const safePage = totalPages > 0 ? Math.min(page, totalPages) : 1
  const startIndex = (safePage - 1) * PAGE_SIZE
  const paginatedProducts = allProducts.slice(startIndex, startIndex + PAGE_SIZE)

  return {
    info: {
      count: totalCount,
      pages: totalPages,
      next: safePage < totalPages ? safePage + 1 : null,
      prev: safePage > 1 ? safePage - 1 : null,
    },
    results: paginatedProducts,
  }
}
