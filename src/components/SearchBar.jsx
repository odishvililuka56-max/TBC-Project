function SearchBar({
  searchInput,
  onSearchChange,
  onSearchSubmit,
  onClearSearch,
}) {
  return (
    <form
      onSubmit={onSearchSubmit}
      role="search"
      aria-label="ტექნიკის ძებნა"
      className="w-full"
    >
      <label
        htmlFor="product-search-input"
        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
      >
        ტექნიკის ძებნა დასახელებით ან ბრენდით
      </label>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <span
            className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400"
            aria-hidden="true"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </span>

          <input
            id="product-search-input"
            type="text"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="მაგ: MacBook, iPhone, Samsung, AirPods..."
            autoComplete="off"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/90 py-2.5 pr-10 pl-11 text-sm text-slate-100 placeholder-slate-500 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/25 focus:outline-none"
          />

          {searchInput && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label="ძებნის ველის გასუფთავება"
              className="absolute inset-y-0 right-2.5 flex items-center rounded-md px-1.5 text-slate-400 transition hover:text-white focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            >
              <svg
                className="h-4 w-4"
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
          )}
        </div>

        <button
          type="submit"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.25)] transition hover:bg-emerald-400 focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none"
        >
          <span>ძებნა</span>
        </button>
      </div>
    </form>
  )
}

export default SearchBar
