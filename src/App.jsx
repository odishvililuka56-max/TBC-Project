import { useCallback, useEffect, useState } from 'react'
import EmptyState from './components/EmptyState'
import ErrorMessage from './components/ErrorMessage'
import FilterPanel from './components/FilterPanel'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Pagination from './components/Pagination'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModal'
import SearchBar from './components/SearchBar'
import { fetchProducts } from './services/api'
import { sortProducts } from './utils/productHelpers'

const INITIAL_PAGINATION = {
  count: 0,
  pages: 0,
  next: null,
  prev: null,
}

function App() {
  const [products, setProducts] = useState([])
  const [paginationInfo, setPaginationInfo] = useState(INITIAL_PAGINATION)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [sortOption, setSortOption] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  // Debounce search input (~350ms) and reset pagination when query changes
  useEffect(() => {
    const trimmed = searchInput.trim()

    if (trimmed === debouncedSearch) {
      return
    }

    const timerId = setTimeout(() => {
      setDebouncedSearch(trimmed)
      setCurrentPage(1)
    }, 350)

    return () => {
      clearTimeout(timerId)
    }
  }, [searchInput, debouncedSearch])

  // Fetch tech products from DummyJSON API whenever query, filters, or page change
  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchProducts({
          page: currentPage,
          search: debouncedSearch,
          category: categoryFilter,
          status: statusFilter,
          signal: controller.signal,
        })

        setProducts(data.results)
        setPaginationInfo(data.info)
      } catch (err) {
        if (err.name === 'AbortError') {
          return
        }

        setProducts([])
        setPaginationInfo(INITIAL_PAGINATION)
        setError(
          err.message ||
            'პროდუქტების ჩატვირთვისას მოულოდნელი შეცდომა დაფიქსირდა.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      controller.abort()
    }
  }, [currentPage, debouncedSearch, statusFilter, categoryFilter, retryCount])

  function handleSearchChange(value) {
    setSearchInput(value)
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    setDebouncedSearch(searchInput.trim())
    setCurrentPage(1)
  }

  function handleClearSearch() {
    setSearchInput('')
    setDebouncedSearch('')
    setCurrentPage(1)
  }

  function handleStatusChange(value) {
    setStatusFilter(value)
    setCurrentPage(1)
  }

  function handleCategoryChange(value) {
    setCategoryFilter(value)
    setCurrentPage(1)
  }

  function handleSortChange(value) {
    setSortOption(value)
  }

  function handleResetAll() {
    setSearchInput('')
    setDebouncedSearch('')
    setStatusFilter('')
    setCategoryFilter('')
    setSortOption('default')
    setCurrentPage(1)
  }

  function handlePageChange(nextPage) {
    setCurrentPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleRetry() {
    setRetryCount((prev) => prev + 1)
  }

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null)
  }, [])

  const displayedProducts = sortProducts(products, sortOption)

  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar
        totalProducts={paginationInfo.count}
        currentPage={currentPage}
        totalPages={paginationInfo.pages}
        isLoading={isLoading}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <section
          aria-label="ძებნისა და ფილტრაციის პანელი"
          className="mb-8 space-y-5 rounded-2xl border border-slate-800/90 bg-slate-900/75 p-4 shadow-xl backdrop-blur-sm sm:p-6"
        >
          <SearchBar
            searchInput={searchInput}
            onSearchChange={handleSearchChange}
            onSearchSubmit={handleSearchSubmit}
            onClearSearch={handleClearSearch}
          />

          <FilterPanel
            statusFilter={statusFilter}
            onStatusChange={handleStatusChange}
            categoryFilter={categoryFilter}
            onCategoryChange={handleCategoryChange}
            sortOption={sortOption}
            onSortChange={handleSortChange}
            debouncedSearch={debouncedSearch}
            onClearSearch={handleClearSearch}
            onResetAll={handleResetAll}
          />
        </section>

        {isLoading && <Loader count={8} />}

        {!isLoading && error && (
          <ErrorMessage message={error} onRetry={handleRetry} />
        )}

        {!isLoading && !error && displayedProducts.length === 0 && (
          <EmptyState
            searchQuery={debouncedSearch}
            statusFilter={statusFilter}
            categoryFilter={categoryFilter}
            onReset={handleResetAll}
          />
        )}

        {!isLoading && !error && displayedProducts.length > 0 && (
          <>
            <ProductGrid
              products={displayedProducts}
              onSelectProduct={setSelectedProduct}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={paginationInfo.pages}
              totalCount={paginationInfo.count}
              hasPrev={Boolean(paginationInfo.prev)}
              hasNext={Boolean(paginationInfo.next)}
              isLoading={isLoading}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/80 py-5 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4">
          TechStore Explorer • TBC Tech School • მონაცემები:{' '}
          <a
            href="https://dummyjson.com/docs/products"
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 transition hover:text-emerald-300 hover:underline"
          >
            dummyjson.com
          </a>
        </div>
      </footer>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}

export default App
