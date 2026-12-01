import {
  AVAILABILITY_OPTIONS,
  CATEGORY_OPTIONS,
  SORT_OPTIONS,
} from '../utils/productHelpers'

function FilterPanel({
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  sortOption,
  onSortChange,
  debouncedSearch,
  onClearSearch,
  onResetAll,
}) {
  const hasActiveControls = Boolean(
    debouncedSearch || statusFilter || categoryFilter || sortOption !== 'default'
  )

  const selectedStatusLabel =
    AVAILABILITY_OPTIONS.find((item) => item.value === statusFilter)?.label || ''
  const selectedCategoryLabel =
    CATEGORY_OPTIONS.find((item) => item.value === categoryFilter)?.label || ''
  const selectedSortLabel =
    SORT_OPTIONS.find((item) => item.value === sortOption)?.label || ''

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="status-filter"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            ხელმისაწვდომობა
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-slate-700/80 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:outline-none"
          >
            {AVAILABILITY_OPTIONS.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="category-filter"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            კატეგორია
          </label>
          <select
            id="category-filter"
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-slate-700/80 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:outline-none"
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="sort-select"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            სორტირება
          </label>
          <select
            id="sort-select"
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-slate-700/80 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-slate-400">აქტიური ფილტრები:</span>

          {!hasActiveControls && (
            <span className="text-slate-500">
              არ არის არჩეული — ნაჩვენებია სტანდარტული სია
            </span>
          )}

          {debouncedSearch && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label={`ძებნის ფილტრის მოხსნა: ${debouncedSearch}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300 transition hover:bg-emerald-500/20 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            >
              <span>ძებნა: &ldquo;{debouncedSearch}&rdquo;</span>
              <span aria-hidden="true">×</span>
            </button>
          )}

          {statusFilter && (
            <button
              type="button"
              onClick={() => onStatusChange('')}
              aria-label={`სტატუსის ფილტრის მოხსნა: ${selectedStatusLabel}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-cyan-300 transition hover:bg-cyan-500/20 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
            >
              <span>სტატუსი: {selectedStatusLabel}</span>
              <span aria-hidden="true">×</span>
            </button>
          )}

          {categoryFilter && (
            <button
              type="button"
              onClick={() => onCategoryChange('')}
              aria-label={`კატეგორიის ფილტრის მოხსნა: ${selectedCategoryLabel}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-indigo-300 transition hover:bg-indigo-500/20 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              <span>კატეგორია: {selectedCategoryLabel}</span>
              <span aria-hidden="true">×</span>
            </button>
          )}

          {sortOption !== 'default' && (
            <button
              type="button"
              onClick={() => onSortChange('default')}
              aria-label={`სორტირების მოხსნა: ${selectedSortLabel}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-amber-300 transition hover:bg-amber-500/20 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            >
              <span>{selectedSortLabel}</span>
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>

        {hasActiveControls && (
          <button
            type="button"
            onClick={onResetAll}
            className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-700 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          >
            ყველას გასუფთავება
          </button>
        )}
      </div>
    </div>
  )
}

export default FilterPanel
