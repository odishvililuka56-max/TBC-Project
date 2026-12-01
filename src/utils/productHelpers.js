export const AVAILABILITY_OPTIONS = [
  { value: '', label: 'ყველა სტატუსი' },
  { value: 'In Stock', label: 'მარაგშია (In Stock)' },
  { value: 'Low Stock', label: 'მცირე მარაგი (Low Stock)' },
  { value: 'Out of Stock', label: 'ამოწურულია (Out of Stock)' },
]

export const CATEGORY_OPTIONS = [
  { value: '', label: 'ყველა კატეგორია' },
  { value: 'smartphones', label: 'სმარტფონები (Smartphones)' },
  { value: 'laptops', label: 'ლეპტოპები (Laptops)' },
  { value: 'tablets', label: 'პლანშეტები (Tablets)' },
  { value: 'mobile-accessories', label: 'აქსესუარები (Accessories)' },
]

export const SORT_OPTIONS = [
  { value: 'default', label: 'სტანდარტული რიგი' },
  { value: 'name-asc', label: 'დასახელება: A–Z' },
  { value: 'name-desc', label: 'დასახელება: Z–A' },
  { value: 'price-asc', label: 'ფასი: დაბლიდან მაღლა' },
  { value: 'price-desc', label: 'ფასი: მაღლიდან დაბლა' },
]

/**
 * Maps product availabilityStatus values from DummyJSON to Tailwind badge classes.
 */
export function getAvailabilityBadgeClasses(status) {
  const normalized = (status || '').toLowerCase()

  if (normalized === 'in stock') {
    return {
      container: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]',
    }
  }

  if (normalized === 'out of stock') {
    return {
      container: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      dot: 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]',
    }
  }

  return {
    container: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]',
  }
}

/**
 * Returns a new sorted array of products without mutating the original array.
 */
export function sortProducts(products, sortOption) {
  const copied = [...products]

  if (sortOption === 'name-asc') {
    return copied.sort((a, b) => a.title.localeCompare(b.title))
  }

  if (sortOption === 'name-desc') {
    return copied.sort((a, b) => b.title.localeCompare(a.title))
  }

  if (sortOption === 'price-asc') {
    return copied.sort((a, b) => a.price - b.price)
  }

  if (sortOption === 'price-desc') {
    return copied.sort((a, b) => b.price - a.price)
  }

  return copied
}
